import { db } from "@/db";
import { businesses } from "@/db/schema";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { desc } from "drizzle-orm";

export async function GET() {
  const session = await auth();
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const data = await db
      .select()
      .from(businesses)
      .orderBy(desc(businesses.createdAt));
    return NextResponse.json(data);
  } catch (error) {
    console.error("Get Businesses API Error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}