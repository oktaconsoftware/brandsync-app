import { NextResponse } from "next/server";
import { db } from "@/db";
import { supportTickets, feedbackSubmissions, helpArticles, businesses } from "@/db/schema";
import { eq, desc, count, and } from "drizzle-orm";
import { auth } from "@/auth";
import { support, users } from "@/db/schema";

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
  return NextResponse.json({ 
    tickets, 
    articles,
    workspace: {
      recentTickets: tickets.slice(0, 5),
      notifications: [],
      tutorial: { videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
    }
  });
}

export async function POST(req) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [biz] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
  if (!biz) return NextResponse.json({ error: "Business not found" }, { status: 404 });

  const body = await req.json();
  const { type, subject, message, rating, feedback } = body;

  if (type === "ticket") {
    if (!subject || !message) return NextResponse.json({ error: "Subject and message required" }, { status: 400 });
    const category = body.category || "General";
    const priority = body.priority || "normal";

    // ==========================================
    // ADDED: Dynamic Workload-Balanced Assignment by Aditya Salokhe
    // ==========================================
    let assignedSupportId = null;
    
    const eligibleSupport = await db
      .select()
      .from(support)
      .where(eq(support.designation, category));

    if (eligibleSupport && eligibleSupport.length > 0) {
      let minOpenTickets = Infinity;

      for (const staff of eligibleSupport) {
        const [result] = await db
          .select({ openCount: count() })
          .from(supportTickets)
          .where(
            and(
              eq(supportTickets.assignedSupportId, staff.id),
              eq(supportTickets.status, "open")
            )
          );

        const openCount = result?.openCount || 0;
        if (openCount < minOpenTickets) {
          minOpenTickets = openCount;
          assignedSupportId = staff.id;
        }
      }
    }
    // ==========================================
    const [ticket] = await db.insert(supportTickets).values({ 
      userId: session.user.id,
      businessId: biz.id, 
      subject, 
      message, 
      assignedSupportId,
      category, 
      priority 
    }).returning();
    return NextResponse.json({ ok: true, ticket });
  }

  if (type === "feedback") {
    const [fb] = await db.insert(feedbackSubmissions).values({ businessId: biz.id, rating: rating || 5, feedback }).returning();
    return NextResponse.json({ ok: true, feedback: fb });
  }

  return NextResponse.json({ error: "Unknown type" }, { status: 400 });
}
