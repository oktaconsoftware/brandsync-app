import { db } from "@/db";
import { businesses } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await db.select().from(businesses);
  return NextResponse.json(data);
}