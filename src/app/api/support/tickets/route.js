import { NextResponse } from "next/server";
import { db } from "@/db";
import { support, supportTickets } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export async function PATCH(req, { params }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Resolve Support Person from authenticated user
    const [currentSupport] = await db
      .select()
      .from(support)
      .where(eq(support.userId, session.user.id));

    if (!currentSupport || currentSupport.role !== "support") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Await params for Next.js 15+ compatibility
    const resolvedParams = await params;
    const { id } = resolvedParams;
    
    const { status } = await req.json();

    if (!status) {
      return NextResponse.json({ error: "Status is required" }, { status: 400 });
    }

    const ticketId = parseInt(id, 10);
    if (isNaN(ticketId)) {
      return NextResponse.json({ error: "Invalid ticket ID" }, { status: 400 });
    }

    // Verify ticket exists and belongs to this support person
    const [ticket] = await db
      .select()
      .from(supportTickets)
      .where(eq(supportTickets.id, ticketId));

    if (!ticket || ticket.assignedSupportId !== currentSupport.id) {
      return NextResponse.json({ error: "Ticket not found or unauthorized" }, { status: 404 });
    }

    // Update ticket status and timestamp
    const [updatedTicket] = await db
      .update(supportTickets)
      .set({
        status,
        updatedAt: new Date(),
      })
      .where(eq(supportTickets.id, ticketId))
      .returning();

    return NextResponse.json({ success: true, ticket: updatedTicket });
  } catch (error) {
    console.error("Ticket update error:", error);
    return NextResponse.json(
      { 
        error: "Internal Server Error", 
        details: error.message,
        stack: error.stack 
      }, 
      { status: 500 }
    );
  }
}