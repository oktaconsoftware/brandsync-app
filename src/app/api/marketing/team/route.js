import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { marketers, users } from "@/db/schema";
import { eq, and, ne } from "drizzle-orm";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, id: sessionId } = session.user;
    const userEmail = session.user.email;

    // 1. Fetch current user's marketer profile using robust email/session lookup
    let marketerProfile = null;
    if (userEmail) {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.email, userEmail))
        .limit(1);
    }
    
    if (!marketerProfile && sessionId) {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.id, sessionId))
        .limit(1);
    }

    if (!marketerProfile) {
      return NextResponse.json({ error: "Marketer profile not found" }, { status: 404 });
    }

    let teamMembers = [];
    const currentRole = marketerProfile.role || role;

    // 2. Fetch team members based on hierarchy and legacy fields
    if (currentRole === "marketing" || currentRole === "mdirector") {
      // Marketing Person sees ALL managers and executives in their hierarchy
      teamMembers = await db
        .select()
        .from(marketers)
        .where(
          and(
            eq(marketers.userId, marketerProfile.userId || sessionId),
            ne(marketers.id, marketerProfile.id)
          )
        );
    } else if (currentRole === "m_manager") {
      // Marketing Manager sees only executives under them via legacy mmid
      teamMembers = await db
        .select()
        .from(marketers)
        .where(
          and(
            eq(marketers.mmid, marketerProfile.id),
            eq(marketers.role, "m_executive")
          )
        );
    }

    // Sanitize output (don't send password hashes)
    const sanitizedTeam = teamMembers.map(({ passwordHash, ...rest }) => rest);

    return NextResponse.json({ team: sanitizedTeam });
  } catch (error) {
    console.error("GET TEAM ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, id: sessionId } = session.user;
    const userEmail = session.user.email;
    const { name, email, targetRole, password, profitSharingPercentage, managerId, phone, upiId } = await req.json();
    const phoneClean = phone?.trim() ? phone.trim() : null;
    const upiIdClean = upiId?.trim() ? upiId.trim() : null;

    if (!phoneClean || !/^\d{10}$/.test(phoneClean)) {
      return NextResponse.json({ error: "Mobile number is required and must be exactly 10 digits" }, { status: 400 });
    }

    if (!upiIdClean) {
      return NextResponse.json({ error: "Payout UPI ID is required" }, { status: 400 });
    }

    if (!name || !email || !targetRole) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const emailLower = email.toLowerCase().trim();

    // 1. Fetch current user's marketer profile using robust lookup
    let marketerProfile = null;
    if (userEmail) {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.email, userEmail))
        .limit(1);
    }
    if (!marketerProfile && sessionId) {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.id, sessionId))
        .limit(1);
    }

    if (!marketerProfile) {
      return NextResponse.json({ error: "Marketer profile not found" }, { status: 404 });
    }

    const currentRole = marketerProfile.role || role;

    // 2. Validate hierarchy permissions
    if (currentRole === "m_manager" && targetRole !== "m_executive") {
      return NextResponse.json({ error: "Managers can only add executives" }, { status: 403 });
    }

    if (targetRole !== "m_manager" && targetRole !== "m_executive") {
      return NextResponse.json({ error: "Invalid target role" }, { status: 400 });
    }

    // Check if email already exists in marketers table
    const [existingMarketer] = await db
      .select()
      .from(marketers)
      .where(eq(marketers.email, emailLower))
      .limit(1);

    if (existingMarketer) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    // Check if email already exists in users table
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, emailLower))
      .limit(1);

    if (existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    // 3. Prepare marketer creation payload with original ternary calculations for mmid/meid
    const newId = crypto.randomUUID();
    let finalPasswordHash = "no-credentials";

    if (targetRole === "m_manager") {
      if (!password || password.length < 8) {
        return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
      }
      finalPasswordHash = await bcrypt.hash(password, 10);
    }

    const newMarketer = {
      id: newId,
      userId: marketerProfile.userId || sessionId,
      name,
      email: emailLower,
      role: targetRole,
      passwordHash: finalPasswordHash,
      profitSharingPercentage: parseFloat(profitSharingPercentage || 0),
      mmid: targetRole === "m_manager" ? newId : (currentRole === "m_manager" ? marketerProfile.id : (managerId || null)),
      meid: targetRole === "m_executive" ? newId : null,
      parentId: managerId || marketerProfile.id,
      phone: phoneClean,
      upiId: upiIdClean,
      onboarded: true,
    };

    await db.insert(marketers).values(newMarketer);

    const { passwordHash, ...sanitized } = newMarketer;

    return NextResponse.json({ success: true, member: sanitized });
  } catch (error) {
    console.error("POST TEAM ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, id: sessionId } = session.user;
    const userEmail = session.user.email;
    const body = await req.json();
    const { id, name, email, phone, upiId, profitSharingPercentage, managerId, password } = body;

    if (!id) {
      return NextResponse.json({ error: "Member ID is required" }, { status: 400 });
    }

    const phoneClean = phone?.trim() ? phone.trim() : null;
    const upiIdClean = upiId?.trim() ? upiId.trim() : null;

    if (!phoneClean || !/^\d{10}$/.test(phoneClean)) {
      return NextResponse.json({ error: "Mobile number is required and must be exactly 10 digits" }, { status: 400 });
    }

    if (!upiIdClean) {
      return NextResponse.json({ error: "Payout UPI ID is required" }, { status: 400 });
    }

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const emailLower = email.toLowerCase().trim();

    // 1. Fetch current caller's marketer profile
    let callerProfile = null;
    if (userEmail) {
      [callerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.email, userEmail))
        .limit(1);
    }
    if (!callerProfile && sessionId) {
      [callerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.id, sessionId))
        .limit(1);
    }

    if (!callerProfile) {
      return NextResponse.json({ error: "Marketer profile not found" }, { status: 404 });
    }

    const callerRole = callerProfile.role || role;

    // 2. Fetch target member to edit
    const [targetMember] = await db
      .select()
      .from(marketers)
      .where(eq(marketers.id, id))
      .limit(1);

    if (!targetMember) {
      return NextResponse.json({ error: "Representative not found" }, { status: 404 });
    }

    // 3. Permission checks
    if (callerRole === "m_manager") {
      if (targetMember.role !== "m_executive" || targetMember.mmid !== callerProfile.id) {
        return NextResponse.json({ error: "Permission denied: Managers can only edit their own executives" }, { status: 403 });
      }
    } else if (callerRole === "marketing" || callerRole === "mdirector") {
      if (targetMember.userId !== (callerProfile.userId || sessionId)) {
        return NextResponse.json({ error: "Permission denied" }, { status: 403 });
      }
    } else {
      return NextResponse.json({ error: "Permission denied" }, { status: 403 });
    }

    // 4. Check if email was changed and is already taken by someone else
    if (emailLower !== targetMember.email.toLowerCase()) {
      const [existingMarketer] = await db
        .select()
        .from(marketers)
        .where(and(eq(marketers.email, emailLower), ne(marketers.id, id)))
        .limit(1);

      if (existingMarketer) {
        return NextResponse.json({ error: "Email already registered to another marketer" }, { status: 400 });
      }
    }

    // 5. Build update payload
    const updateData = {
      name,
      email: emailLower,
      phone: phoneClean,
      upiId: upiIdClean,
      profitSharingPercentage: parseFloat(profitSharingPercentage || 0),
      updatedAt: new Date(),
    };

    if (password && password.trim().length >= 8) {
      updateData.passwordHash = await bcrypt.hash(password.trim(), 10);
    }

    if (callerRole === "marketing" || callerRole === "mdirector") {
      if (targetMember.role === "m_executive" && managerId !== undefined) {
        updateData.mmid = managerId || null;
        updateData.parentId = managerId || callerProfile.id;
      }
    }

    await db.update(marketers).set(updateData).where(eq(marketers.id, id));

    // Also update matching user record if exists
    if (targetMember.email) {
      const userUpdate = { name, email: emailLower };
      if (updateData.passwordHash) {
        userUpdate.password = updateData.passwordHash;
      }
      await db.update(users).set(userUpdate).where(eq(users.email, targetMember.email));
    }

    const [updatedMember] = await db
      .select()
      .from(marketers)
      .where(eq(marketers.id, id))
      .limit(1);

    const { passwordHash: _, ...sanitized } = updatedMember;

    return NextResponse.json({ success: true, member: sanitized });
  } catch (error) {
    console.error("PUT TEAM ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}