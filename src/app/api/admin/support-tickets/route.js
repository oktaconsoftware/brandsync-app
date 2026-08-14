import { db } from "@/db"; // Adjust your database import path
import { supportTickets, support } from "@/db/schema"; // Adjust your schema import path
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET: Fetch all support tickets and all support staff members
export async function GET() {
  try {
    const tickets = await db.select().from(supportTickets).orderBy(supportTickets.createdAt);
    
    // Fetch support persons to populate the dropdown options
    const supportPersons = await db.select({
      id: support.id,
      userId: support.userId,
      name: support.name,
      designation: support.designation,
    }).from(support);

    return NextResponse.json({ success: true, tickets, supportPersons }, { status: 200 });
  } catch (error) {
    console.error("Error fetching support tickets:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch tickets" }, { status: 500 });
  }
}

// PATCH: Update ticket status and/or assigned support person
export async function PATCH(request) {
  try {
    const { id, status, assignedSupportId } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing ticket ID" }, { status: 400 });
    }

    const updateData = { updatedAt: new Date() };

    if (status) {
      const validStatuses = ["open", "started", "in process", "closed"];
      if (!validStatuses.includes(status)) {
        return NextResponse.json({ success: false, error: "Invalid status value" }, { status: 400 });
      }
      updateData.status = status;
    }

    if (assignedSupportId !== undefined) {
      updateData.assignedSupportId = assignedSupportId || null;
    }

    const updatedTicket = await db
      .update(supportTickets)
      .set(updateData)
      .where(eq(supportTickets.id, id))
      .returning();

    return NextResponse.json({ success: true, ticket: updatedTicket[0] }, { status: 200 });
  } catch (error) {
    console.error("Error updating support ticket:", error);
    return NextResponse.json({ success: false, error: "Failed to update ticket" }, { status: 500 });
  }
}