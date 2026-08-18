import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { festivals } from "@/db/schema";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!Array.isArray(body)) {
      return NextResponse.json(
        {
          success: false,
          error: "JSON root must be an array.",
        },
        { status: 400 }
      );
    }

    let inserted = 0;
    let updated = 0;
    let skipped = 0;

    // Supports your current nested JSON:
    //
    // [
    //   {
    //     "season": "...",
    //     "festivals": [
    //       {
    //         "festival": "Holi",
    //         "date": "2026-03-04",
    //         "day": "Wednesday"
    //       }
    //     ]
    //   }
    // ]

    const festivalItems = [];

    for (const group of body) {
      if (Array.isArray(group?.festivals)) {
        festivalItems.push(...group.festivals);
      } else if (group?.festival || group?.name) {
        festivalItems.push(group);
      }
    }

    for (const item of festivalItems) {
      const name = String(
        item?.festival || item?.name || ""
      ).trim();

      const festivalDate = String(
        item?.date || item?.festivalDate || ""
      ).trim();

      if (!name || !festivalDate) {
        skipped++;
        continue;
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(festivalDate)) {
        skipped++;
        continue;
      }

      const year = Number(
        festivalDate.substring(0, 4)
      );

      if (!year) {
        skipped++;
        continue;
      }

      const existing = await db
        .select()
        .from(festivals)
        .where(
          and(
            eq(festivals.name, name),
            eq(
              festivals.festivalDate,
              festivalDate
            ),
            eq(festivals.year, year)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        await db
          .update(festivals)
          .set({
            type: item?.type || "Festival",

            greeting:
              item?.greeting ||
              `Warm wishes on ${name}.`,

            isActive: true,

            updatedAt: new Date(),
          })
          .where(
            eq(
              festivals.id,
              existing[0].id
            )
          );

        updated++;
      } else {
        await db
          .insert(festivals)
          .values({
            name,

            festivalDate,

            year,

            country: "India",

            type: item?.type || "Festival",

            greeting:
              item?.greeting ||
              `Warm wishes on ${name}.`,

            apiSource: "manual-json",

            externalId: null,

            isActive: true,
          });

        inserted++;
      }
    }

    return NextResponse.json({
      success: true,
      total: festivalItems.length,
      inserted,
      updated,
      skipped,
    });
  } catch (error) {
    console.error(
      "FESTIVAL IMPORT ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Festival import failed.",
      },
      { status: 500 }
    );
  }
}