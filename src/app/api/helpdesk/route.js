import { NextResponse } from "next/server";
import { db } from "@/db";
import { supportTickets, feedbackSubmissions, helpArticles, businesses } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [biz] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
  if (!biz) return NextResponse.json({ error: "Business not found" }, { status: 404 });

  const { searchParams } = new URL(req.url);
  const section = searchParams.get("section") || "all";

  if (section === "tickets") {
    const tickets = await db.select().from(supportTickets).where(eq(supportTickets.businessId, biz.id)).orderBy(desc(supportTickets.createdAt));
    return NextResponse.json({ tickets });
  }

  if (section === "articles") {
    const articles = await db.select().from(helpArticles).where(eq(helpArticles.isActive, true)).orderBy(helpArticles.order);
    return NextResponse.json({ articles });
  }

  const tickets = await db.select().from(supportTickets).where(eq(supportTickets.businessId, biz.id)).orderBy(desc(supportTickets.createdAt)).limit(50);
  const articles = await db.select().from(helpArticles).where(eq(helpArticles.isActive, true)).orderBy(helpArticles.order);
  return NextResponse.json({ tickets, articles });
}

export async function POST(req) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [biz] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
  if (!biz) return NextResponse.json({ error: "Business not found" }, { status: 404 });

  const { type, subject, message, rating, feedback } = await req.json();

  if (type === "ticket") {
    if (!subject || !message) return NextResponse.json({ error: "Subject and message required" }, { status: 400 });
    const [ticket] = await db.insert(supportTickets).values({ businessId: biz.id, subject, message }).returning();
    return NextResponse.json({ ok: true, ticket });
  }

  if (type === "feedback") {
    const [fb] = await db.insert(feedbackSubmissions).values({ businessId: biz.id, rating: rating || 5, feedback }).returning();
    return NextResponse.json({ ok: true, feedback: fb });
  }

  return NextResponse.json({ error: "Unknown type" }, { status: 400 });
}
