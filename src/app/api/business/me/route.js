import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth"; 
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const result = await db
      .select() // This gets all 20+ columns from your schema
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!result.length) return NextResponse.json({});

    return NextResponse.json(result[0]);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}