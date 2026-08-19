import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { users, marketers } from "@/db/schema";
import { eq, and, ne, or } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, id: sessionId } = session.user;
    const { name, email, image, phone, upiId } = await req.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const phoneClean = phone?.trim() ? phone.trim() : null;
    const upiClean = upiId?.trim() ? upiId.trim() : null;
    if (phoneClean && !/^\d{10}$/.test(phoneClean)) {
      return NextResponse.json({ error: "Mobile number must be exactly 10 digits and contain only numbers" }, { status: 400 });
    }

    const emailLower = email.toLowerCase().trim();

    // 1. Check if email is already taken by another user/marketer
    // Check users table
    const [existingUser] = await db
      .select()
      .from(users)
      .where(and(eq(users.email, emailLower), ne(users.id, sessionId)))
      .limit(1);

    if (existingUser) {
      return NextResponse.json({ error: "Email is already taken" }, { status: 400 });
    }

    // Check marketers table
    // For marketing role, sessionId corresponds to users.id. For m manager role, sessionId corresponds to marketers.id.
    const [existingMarketer] = await db
      .select()
      .from(marketers)
      .where(
        role === "marketing"
          ? and(eq(marketers.email, emailLower), ne(marketers.userId, sessionId))
          : and(eq(marketers.email, emailLower), ne(marketers.id, sessionId))
      )
      .limit(1);

    if (existingMarketer) {
      return NextResponse.json({ error: "Email is already taken" }, { status: 400 });
    }

    // 2. Perform updates based on role
    if (role === "marketing") {
      // Update users table (stores image in users.image)
      const userUpdate = { name, email: emailLower };
      if (image !== undefined) {
        userUpdate.image = image;
      }
      await db.update(users).set(userUpdate).where(eq(users.id, sessionId));

      // Update marketers table (does not need image column update since marketing person picture is stored in user table)
      await db.update(marketers).set({ name, email: emailLower, phone: phoneClean, upiId: upiClean }).where(and(eq(marketers.userId, sessionId), or(eq(marketers.role, "marketing"), eq(marketers.role, "mdirector"))));
    } else if (role === "m_manager") {
      // Update marketers table only (since managers are not in the users table, and stores image in marketers.image)
      const marketerUpdate = { name, email: emailLower, phone: phoneClean, upiId: upiClean };
      if (image !== undefined) {
        marketerUpdate.image = image;
      }
      await db.update(marketers).set(marketerUpdate).where(eq(marketers.id, sessionId));
    } else {
      return NextResponse.json({ error: "Invalid role for profile updates" }, { status: 403 });
    }

    return NextResponse.json({ success: true, user: { name, email: emailLower, image, phone: phoneClean } });
  } catch (error) {
    console.error("PROFILE UPDATE ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, id: sessionId } = session.user;
    let name = "";
    let email = "";
    let image = null;
    let phone = null;
    let marketerProfileId = null;
    let profitSharingPercentage = "0";
    let upiId = "";

    if (role === "marketing") {
      const [dbUser] = await db.select().from(users).where(eq(users.id, sessionId)).limit(1);
      if (dbUser) {
        name = dbUser.name;
        email = dbUser.email;
        image = dbUser.image;
        
        const [dbMarketer] = await db.select().from(marketers).where(and(eq(marketers.userId, sessionId), or(eq(marketers.role, "marketing"), eq(marketers.role, "mdirector")))).limit(1);
        if (dbMarketer) {
          phone = dbMarketer.phone;
          marketerProfileId = dbMarketer.id;
          profitSharingPercentage = String(dbMarketer.profitSharingPercentage || "0");
          upiId = dbMarketer.upiId || "";
        }
      }
    } else if (role === "m_manager") {
      const [dbMarketer] = await db.select().from(marketers).where(eq(marketers.id, sessionId)).limit(1);
      if (dbMarketer) {
        name = dbMarketer.name;
        email = dbMarketer.email;
        image = dbMarketer.image;
        phone = dbMarketer.phone;
        marketerProfileId = dbMarketer.id;
        profitSharingPercentage = String(dbMarketer.profitSharingPercentage || "0");
        upiId = dbMarketer.upiId || "";
      }
    }

    return NextResponse.json({ user: { name, email, image, phone, marketerProfileId, profitSharingPercentage, upiId } });
  } catch (error) {
    console.error("GET PROFILE ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
