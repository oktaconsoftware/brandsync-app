import { NextResponse } from "next/server";
import { and, eq, asc } from "drizzle-orm";

import { db } from "@/db";
import { festivals } from "@/db/schema";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const year =
      Number(searchParams.get("year")) ||
      new Date().getFullYear();

    const rows = await db
      .select()
      .from(festivals)
      .where(
        and(
          eq(festivals.year, year),
          eq(festivals.isActive, true)
        )
      )
      .orderBy(
        asc(festivals.festivalDate)
      );

    return NextResponse.json({
      success: true,
      year,
      festivals: rows,
    });
  } catch (error) {
    console.error(
      "GET FESTIVALS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to load festivals",
      },
      { status: 500 }
    );
  }
}