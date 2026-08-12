import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { marketers } from "@/db/schema";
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

    // 1. Fetch current user's marketer profile
    let marketerProfile = null;
    if (role === "marketing") {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.userId, sessionId))
        .limit(1);
    } else if (role === "m manager") {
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

    // 2. Fetch team members based on hierarchy
    if (role === "marketing") {
      // Marketing Person sees ALL managers and executives in their hierarchy
      teamMembers = await db
        .select()
        .from(marketers)
        .where(
          and(
            eq(marketers.userId, marketerProfile.userId),
            ne(marketers.id, marketerProfile.id)
          )
        );
    } else if (role === "m manager") {
      // Marketing Manager sees only executives under them
      teamMembers = await db
        .select()
        .from(marketers)
        .where(
          and(
            eq(marketers.mmid, marketerProfile.id),
            eq(marketers.role, "m executive")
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
    const { name, email, targetRole, password, profitSharingPercentage, managerId } = await req.json();

    if (!name || !email || !targetRole) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const emailLower = email.toLowerCase().trim();

    // 1. Fetch current user's marketer profile
    let marketerProfile = null;
    if (role === "marketing") {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.userId, sessionId))
        .limit(1);
    } else if (role === "m manager") {
      [marketerProfile] = await db
        .select()
        .from(marketers)
        .where(eq(marketers.id, sessionId))
        .limit(1);
    }

    if (!marketerProfile) {
      return NextResponse.json({ error: "Marketer profile not found" }, { status: 404 });
    }

    // 2. Validate hierarchy permissions
    if (role === "m manager" && targetRole !== "m executive") {
      return NextResponse.json({ error: "Managers can only add executives" }, { status: 403 });
    }

    if (targetRole !== "m manager" && targetRole !== "m executive") {
      return NextResponse.json({ error: "Invalid target role" }, { status: 400 });
    }

    // Check if email already exists
    const [existingMarketer] = await db
      .select()
      .from(marketers)
      .where(eq(marketers.email, emailLower))
      .limit(1);

    if (existingMarketer) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    // 3. Prepare marketer creation payload
    const newId = crypto.randomUUID();
    let finalPasswordHash = "no-credentials";

    if (targetRole === "m manager") {
      if (!password || password.length < 6) {
        return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
      }
      finalPasswordHash = await bcrypt.hash(password, 10);
    }

    const newMarketer = {
      id: newId,
      userId: marketerProfile.userId, // Link to the top-level Marketing Person user_id
      name,
      email: emailLower,
      role: targetRole,
      passwordHash: finalPasswordHash,
      profitSharingPercentage: parseFloat(profitSharingPercentage || 0),
      mmid: targetRole === "m manager" ? newId : (role === "m manager" ? marketerProfile.id : (managerId || null)),
      meid: targetRole === "m executive" ? newId : null,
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
