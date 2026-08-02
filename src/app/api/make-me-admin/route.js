import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
  // Get the email directly from the URL
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ error: "Please put your email in the URL!" });
  }

  try {
    // Upgrade the user to admin
    await db
      .update(users)
      .set({ role: "admin" })
      .where(eq(users.email, email));

    return NextResponse.json({ 
      success: true, 
      message: `SUCCESS! ${email} is now an Admin. You can now log in!` 
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to upgrade user" }, { status: 500 });
  }
}