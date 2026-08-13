import { NextResponse } from "next/server";
import { db } from "@/db"; // Adjust path to your Drizzle db instance
import { support, users } from "@/db/schema"; // Updated schema table name to 'support'
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

// GET: Fetch all support staff where role is 'support'
export async function GET() {
  try {
    const data = await db.select().from(support).where(eq(support.role, "support"));
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Add new support staff (Role defaults to 'support' automatically)
export async function POST(req) {
  try {
    const { name, mobileNo, email, password, designation } = await req.json();

    if (!email || !password || !name || !designation) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const defaultRole = "support"; // Enforced default role

    // 1. Insert into master users table first
    const [newUser] = await db.insert(users).values({
      name,
      email,
      passwordHash: hashedPassword,
      role: defaultRole,
      onboarded: true,
    }).returning();

    // 2. Insert into support table linked by userId
    const [newSupport] = await db.insert(support).values({
      userId: newUser.id,
      name,
      mobileNo,
      email,
      passwordHash: hashedPassword,
      role: defaultRole,
      designation,
    }).returning();

    return NextResponse.json({ success: true, data: newSupport }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT: Edit support staff
export async function PUT(req) {
  try {
    const { id, name, mobileNo, email, password, designation } = await req.json();

    const [existing] = await db.select().from(support).where(eq(support.id, id));
    if (!existing) {
      return NextResponse.json({ success: false, error: "Support staff member not found" }, { status: 404 });
    }

    let hashedPassword = existing.passwordHash;
    if (password && password.trim() !== "") {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const defaultRole = "support";

    // Update master users table
    await db.update(users).set({
      name,
      email,
      passwordHash: hashedPassword,
      role: defaultRole,
    }).where(eq(users.id, existing.userId));

    // Update support table
    const [updated] = await db.update(support).set({
      name,
      mobileNo,
      email,
      passwordHash: hashedPassword,
      role: defaultRole,
      designation,
    }).where(eq(support.id, id)).returning();

    return NextResponse.json({ success: true, data: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE: Remove support staff
export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    const [existing] = await db.select().from(support).where(eq(support.id, id));
    if (!existing) {
      return NextResponse.json({ success: false, error: "Support staff member not found" }, { status: 404 });
    }

    // Delete from users table (Cascade will handle support table if configured, otherwise delete both)
    await db.delete(users).where(eq(users.id, existing.userId));
    await db.delete(support).where(eq(support.id, id));

    return NextResponse.json({ success: true, message: "Deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}