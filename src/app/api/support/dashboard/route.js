import { NextResponse } from "next/server";
import { db } from "@/db";
import { support, supportTickets, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { auth } from "@/auth"; // Reuse existing BrandSync auth

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Resolve Support Person from authenticated users.id
    const [currentSupport] = await db
      .select()
      .from(support)
      .where(eq(support.userId, session.user.id));

    if (!currentSupport || currentSupport.role !== "support") {
      return NextResponse.json({ error: "Forbidden: Support access required" }, { status: 403 });
    }

    // Fetch only tickets assigned to this support person
    const tickets = await db
      .select()
      .from(supportTickets)
      .where(eq(supportTickets.assignedSupportId, currentSupport.id))
      .orderBy(desc(supportTickets.createdAt));

    // Calculate statistics (सर्व स्टेट्सचे अचूक कॅल्क्युलेशन)
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === "open").length;
    const started = tickets.filter((t) => t.status === "started").length;
    const in_process = tickets.filter((t) => t.status === "in_process").length;
    const closed = tickets.filter((t) => t.status === "closed").length;

    // Exclude passwordHash from safe profile response
    const { passwordHash, ...safeProfile } = currentSupport;

    return NextResponse.json({
      profile: safeProfile,
      stats: { total, open, started, in_process, closed },
      tickets,
    });
  } catch (error) {
    console.error("Support dashboard API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}