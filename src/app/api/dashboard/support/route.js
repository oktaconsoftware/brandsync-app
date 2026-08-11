import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, supportTickets } from "@/db/schema";
import { auth } from "@/auth";
import { eq, desc } from "drizzle-orm";

const CATEGORIES = new Set(["Technical", "Billing", "QR & NFC", "AI Reviews", "WhatsApp", "General"]);
const PRIORITIES = new Set(["low", "normal", "high", "urgent"]);

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const [business] = await db.select({ id: businesses.id }).from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
    if (!business) return NextResponse.json({ error: "Business not found" }, { status: 404 });
    const tickets = await db.select().from(supportTickets).where(eq(supportTickets.businessId, business.id)).orderBy(desc(supportTickets.createdAt)).limit(20);
    return NextResponse.json({ tickets: tickets.map((ticket) => ({ ...ticket, createdAt: ticket.createdAt?.toISOString(), updatedAt: ticket.updatedAt?.toISOString() })) });
  } catch (error) {
    return NextResponse.json({ error: "Tickets could not be loaded" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await req.json();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    const category = CATEGORIES.has(body.category) ? body.category : "General";
    const priority = PRIORITIES.has(body.priority) ? body.priority : "normal";

    if (subject.length < 5 || subject.length > 180) return NextResponse.json({ error: "Subject must be 5–180 characters" }, { status: 400 });
    if (message.length < 15 || message.length > 4000) return NextResponse.json({ error: "Please provide at least 15 characters of detail" }, { status: 400 });

    const [business] = await db.select({ id: businesses.id }).from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
    if (!business) return NextResponse.json({ error: "Business not found" }, { status: 404 });

    const [ticket] = await db.insert(supportTickets).values({
      userId: session.user.id,
      businessId: business.id,
      subject,
      category,
      priority,
      message,
    }).returning();

    return NextResponse.json({
      ok: true,
      ticket: { ...ticket, ticketNumber: `BS-${String(ticket.id).padStart(5, "0")}`, createdAt: ticket.createdAt?.toISOString(), updatedAt: ticket.updatedAt?.toISOString() },
    });
  } catch (error) {
    console.error("[/api/dashboard/support] failed:", error);
    return NextResponse.json({ error: "Support ticket could not be created" }, { status: 500 });
  }
}
