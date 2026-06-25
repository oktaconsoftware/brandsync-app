import { db } from "@/db"; 
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic"; 

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "No ID" }, { status: 400 });

    const results = await db
      .select({
        id: businesses.id,
        name: businesses.name,
        logoUrl: businesses.logoUrl, // Ensure this is selected
        brandColor: businesses.brandColor,
        googleReviewUrl: businesses.googleReviewUrl,
        category: businesses.category,
      })
      .from(businesses)
      .where(eq(businesses.id, parseInt(id)))
      .limit(1);

    if (!results.length) return NextResponse.json({ error: "Not Found" }, { status: 404 });

    return NextResponse.json(results[0]);
  } catch (error) {
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}