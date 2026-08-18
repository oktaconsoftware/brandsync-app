
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { festivals } from "@/db/schema";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const festivalId = Number(id);
    const body = await request.json();

    if (!festivalId) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid festival ID",
        },
        { status: 400 }
      );
    }

    if (!body.name?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Festival name is required",
        },
        { status: 400 }
      );
    }

    if (!body.festivalDate) {
      return NextResponse.json(
        {
          success: false,
          error: "Festival date is required",
        },
        { status: 400 }
      );
    }

    const selectedDate = new Date(
      `${body.festivalDate}T00:00:00`
    );

    if (Number.isNaN(selectedDate.getTime())) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid festival date",
        },
        { status: 400 }
      );
    }

    const [updatedFestival] = await db
      .update(festivals)
      .set({
        name: body.name.trim(),
        festivalDate: body.festivalDate,
        year: selectedDate.getFullYear(),
        type: body.type || "Festival",
        greeting: body.greeting?.trim() || null,
        isActive: body.isActive !== false,
        updatedAt: new Date(),
      })
      .where(eq(festivals.id, festivalId))
      .returning();

    if (!updatedFestival) {
      return NextResponse.json(
        {
          success: false,
          error: "Festival not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      festival: updatedFestival,
    });
  } catch (error) {
    console.error("UPDATE FESTIVAL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message || "Failed to update festival",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const festivalId = Number(id);

    if (!festivalId) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid festival ID",
        },
        { status: 400 }
      );
    }

    await db
      .delete(festivals)
      .where(eq(festivals.id, festivalId));

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("DELETE FESTIVAL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message || "Failed to delete festival",
      },
      { status: 500 }
    );
  }
}