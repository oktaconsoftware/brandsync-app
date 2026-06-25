import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const [data] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.id, parseInt(id)));

  // If no business found, return null
  return NextResponse.json(data || null);
}