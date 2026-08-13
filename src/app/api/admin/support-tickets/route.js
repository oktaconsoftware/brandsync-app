import { db } from "@/db"; // Adjust your database import path
import { supportTickets } from "@/db/schema"; // Adjust your schema import path
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET: Fetch all support tickets
export async function GET() {
  try {
    const tickets = await db.select().from(supportTickets).orderBy(supportTickets.createdAt);
    return NextResponse.json({ success: true, tickets }, { status: 200 });
  } catch (error) {
    console.error("Error fetching support tickets:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch tickets" }, { status: 500 });
  }
}

// PATCH: Update ticket status
export async function PATCH(request) {
  try {
    const { id, status } = await request.json();

    if (!id || !status) {
      return NextResponse.json({ success: false, error: "Missing ID or status" }, { status: 400 });
    }

    const validStatuses = ["open", "started", "in process", "closed"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ success: false, error: "Invalid status value" }, { status: 400 });
    }

    const updatedTicket = await db
      .update(supportTickets)
      .set({ 
        status, 
        updatedAt: new Date() 
      })
      .where(eq(supportTickets.id, id))
      .returning();

    return NextResponse.json({ success: true, ticket: updatedTicket[0] }, { status: 200 });
  } catch (error) {
    console.error("Error updating support ticket status:", error);
    return NextResponse.json({ success: false, error: "Failed to update ticket" }, { status: 500 });
  }
}