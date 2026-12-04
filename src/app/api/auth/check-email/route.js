// This route checks if an email is already taken in the database. Created by Aditya Salokhe

import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const rawEmail =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, rawEmail))
      .limit(1);

    const isTaken = existing.length > 0;

    return NextResponse.json(
      { available: !isTaken },
      { status: 200 }
    );
  } catch (error) {
    console.error("CHECK_EMAIL_ROUTE_ERROR:", error);

    return NextResponse.json(
      { error: "Unable to verify email availability right now." },
      { status: 500 }
    );
  }
}