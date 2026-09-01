import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";

import { db } from "../../../../db/index";
import {
  brandPostTemplates,
  festivals,
} from "../../../../db/schema";

export const runtime = "nodejs";

function buildTemplateImageUrl(key) {
  if (!key) return "";

  return `/api/brandpost/background?key=${encodeURIComponent(
    String(key).trim()
  )}`;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = Math.max(
      Number(searchParams.get("page") || 1),
      1
    );

    const limit = Math.min(
      Math.max(
        Number(searchParams.get("limit") || 24),
        1
      ),
      100
    );

    const category =
      searchParams.get("category");

    const search =
      searchParams.get("search");

    const festivalId =
      searchParams.get("festivalId");

    const rows = await db
      .select({
        id: brandPostTemplates.id,

        name: brandPostTemplates.name,

        templateType:
          brandPostTemplates.templateType,

        festivalId:
          brandPostTemplates.festivalId,

        festivalName:
          festivals.name,

        r2ObjectKey:
          brandPostTemplates.r2ObjectKey,

        layout:
          brandPostTemplates.layout,

        width:
          brandPostTemplates.width,

        height:
          brandPostTemplates.height,

        isActive:
          brandPostTemplates.isActive,

        createdAt:
          brandPostTemplates.createdAt,
      })
      .from(brandPostTemplates)
      .leftJoin(
        festivals,
        eq(
          brandPostTemplates.festivalId,
          festivals.id
        )
      )
      .where(
        eq(
          brandPostTemplates.isActive,
          true
        )
      )
      .orderBy(
        desc(
          brandPostTemplates.createdAt
        )
      );

    let templates = rows;

    /* CATEGORY */
    if (
      category &&
      category !== "all"
    ) {
      const categoryValue =
        category.trim().toLowerCase();

      templates =
        templates.filter((template) => {
          const templateType =
            String(
              template.templateType || ""
            ).toLowerCase();

          const layoutCategory =
            String(
              template.layout?.metadata
                ?.category || ""
            ).toLowerCase();

          return (
            templateType ===
              categoryValue ||
            layoutCategory ===
              categoryValue
          );
        });
    }

    /* FESTIVAL */
    if (festivalId) {
      templates =
        templates.filter(
          (template) =>
            String(
              template.festivalId
            ) === String(festivalId)
        );
    }

    /* SEARCH */
    if (
      search &&
      search.trim()
    ) {
      const term =
        search.trim().toLowerCase();

      templates =
        templates.filter((template) => {
          return [
            template.name,
            template.templateType,
            template.festivalName,
          ]
            .filter(Boolean)
            .some((value) =>
              String(value)
                .toLowerCase()
                .includes(term)
            );
        });
    }

    const total =
      templates.length;

    const totalPages =
      total > 0
        ? Math.ceil(total / limit)
        : 1;

    const safePage = Math.min(
      page,
      totalPages
    );

    const start =
      (safePage - 1) * limit;

    const paginated =
      templates.slice(
        start,
        start + limit
      );

    const result =
      paginated.map((template) => {
        const imageUrl =
          buildTemplateImageUrl(
            template.r2ObjectKey
          );

        return {
          id: template.id,

          name: template.name,

          templateType:
            template.templateType,

          festivalId:
            template.festivalId,

          festivalName:
            template.festivalName ||
            null,

          width:
            Number(template.width) ||
            1080,

          height:
            Number(template.height) ||
            1350,

          isActive:
            template.isActive,

          r2ObjectKey:
            template.r2ObjectKey,

          /*
           * IMPORTANT:
           * Do NOT return the public R2 URL.
           * Use our same-origin proxy.
           */
          imageUrl,

          previewUrl: imageUrl,

          layout:
            template.layout || {},
        };
      });

    return NextResponse.json({
      success: true,

      templates: result,

      pagination: {
        page: safePage,

        limit,

        total,

        totalPages,
      },
    });
  } catch (error) {
    console.error(
      "TEMPLATE USE API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,

        error:
          error?.message ||
          "Unable to load templates.",
      },
      {
        status: 500,
      }
    );
  }
}