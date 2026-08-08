import { NextResponse } from "next/server";
import { db } from "@/db";
import { customers } from "@/db/schema"; 

export async function POST(request) {
  try {
    // Parse the incoming JSON body
    const body = await request.json();
    const { businessId, name, whatsappNumber, message, source } = body;

    // Validate required fields
    if (!businessId || !name || !whatsappNumber) {
      return NextResponse.json(
        { error: "Business ID, Name, and WhatsApp Number are required." },
        { status: 400 }
      );
    }

    // Insert the lead into the database
    await db.insert(customers).values({
      businessId,
      name,
      whatsappNumber,
      source: source || "Digital Card Form",
      tags: ["New Lead"],
    });

    // Return success response
    return NextResponse.json(
      { success: true, message: "Inquiry saved successfully" },
      { status: 200 }
    );
    
  } catch (error) {
    console.error("API Error saving customer:", error);
    return NextResponse.json(
      { error: "Failed to save inquiry. Please try again." },
      { status: 500 }
    );
  }
}