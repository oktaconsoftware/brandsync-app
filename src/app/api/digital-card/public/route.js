import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, cardEnquiries } from "@/db/schema";
import { eq } from "drizzle-orm";
import { loadCardData } from "../route";

export const dynamic = "force-dynamic";

/* ─── GET — public card data by slug (unauthenticated) ───────────────────── */
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");
    if (!slug) return NextResponse.json({ error: "slug required" }, { status: 400 });

    const [biz] = await db.select().from(businesses).where(eq(businesses.slug, slug)).limit(1);
    if (!biz) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const data = await loadCardData(biz.id);
    if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json(data);
  } catch (err) {
    console.error("[GET /api/digital-card/public]", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

/* ─── POST — submit enquiry / order (public, unauthenticated) ────────────── */
export async function POST(req) {
  try {
    const { slug, itemType, itemName, customerName, customerPhone, message, type } = await req.json();

    if (!slug || !itemName || !customerName || !customerPhone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [biz] = await db.select().from(businesses).where(eq(businesses.slug, slug)).limit(1);
    if (!biz) return NextResponse.json({ error: "Business not found" }, { status: 404 });

    await db.insert(cardEnquiries).values({
      businessId: biz.id,
      itemType: itemType === "service" ? "service" : "product",
      itemName: String(itemName).trim(),
      customerName: String(customerName).trim(),
      customerPhone: String(customerPhone).trim(),
      message: message?.trim() || null,
      type: type === "order" ? "order" : "enquiry",
      status: "new",
    });

    return NextResponse.json({ ok: true, whatsapp: biz.whatsappNumber });
  } catch (err) {
    console.error("[POST /api/digital-card/public]", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
