// src/app/api/business/link-google/route.js
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { googleReviewUrl } = await req.json();

    if (!googleReviewUrl) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // This update flips isNewBusiness to false
    await db.update(businesses)
      .set({
        googleReviewUrl,
        isNewBusiness: false, // This makes the box disappear!
      })
      .where(eq(businesses.userId, session.user.id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}