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

    const exportData = rows.map((festival) => {
      const date = new Date(
        `${festival.festivalDate}T00:00:00`
      );

      return {
        festival: festival.name,
        date: festival.festivalDate,
        day: date.toLocaleDateString(
          "en-IN",
          {
            weekday: "long",
          }
        ),
      };
    });

    return new NextResponse(
      JSON.stringify(exportData, null, 2),
      {
        status: 200,
        headers: {
          "Content-Type":
            "application/json; charset=utf-8",

          "Content-Disposition":
            `attachment; filename="brandsync-festivals-${year}.json"`,
        },
      }
    );
  } catch (error) {
    console.error(
      "EXPORT FESTIVALS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to export festivals",
      },
      { status: 500 }
    );
  }
}