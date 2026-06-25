import { db } from "../../../lib/db";
import { businesses } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  if (!userId || Number.isNaN(userId)) {
    return NextResponse.json({ business: null });
  }

  const result = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, userId))
    .limit(1);

  return NextResponse.json({
    business: result[0] || null,
  });
}
