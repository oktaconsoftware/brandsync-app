import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { auth } from "@/auth";
import { parseBusinessKeywords } from "@/lib/business-keywords";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    if (!Array.isArray(body.keywords)) {
      return NextResponse.json({ error: "keywords must be an array" }, { status: 400 });
    }

    const keywords = parseBusinessKeywords(body.keywords);
    if (keywords.length > 10 || body.keywords.length > 10) {
      return NextResponse.json({ error: "You can save up to 10 keywords" }, { status: 400 });
    }
    if (keywords.some((keyword) => keyword.length > 100)) {
      return NextResponse.json({ error: "Each keyword must be under 100 characters" }, { status: 400 });
    }

    const [updated] = await db
      .update(businesses)
      .set({ autoKeywords: JSON.stringify(keywords), updatedAt: new Date() })
      .where(eq(businesses.userId, session.user.id))
      .returning({ id: businesses.id });

    if (!updated) return NextResponse.json({ error: "Business not found" }, { status: 404 });
    return NextResponse.json({ ok: true, keywords });
  } catch (error) {
    console.error("[/api/dashboard/keywords] failed:", error);
    return NextResponse.json({ error: "Keywords could not be saved" }, { status: 500 });
  }
}
