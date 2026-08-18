import { NextResponse } from "next/server";

import { db } from "@/db";
import { festivals } from "@/db/schema";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      name,
      festivalDate,
      day,
      season,
      year,
      type,
      greeting,
    } = body;

    if (!name || !festivalDate || !year) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, date and year are required",
        },
        { status: 400 }
      );
    }

    const [festival] = await db
      .insert(festivals)
      .values({
        name,
        festivalDate,
        day: day || null,
        season: season || null,
        year: Number(year),
        country: "India",
        type: type || "Festival",
        greeting: greeting || null,
        isActive: true,
      })
      .returning();

    return NextResponse.json({
      success: true,
      festival,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}