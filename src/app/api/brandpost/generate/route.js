import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";

import {
  businesses,
  brandPosts,
  festivals,
} from "@/db/schema";

import {
  generateNormalContent,
  generateFestivalContent,
  generateCaption,
  generateHashtags,
} from "@/lib/brandpost/contentGenerator";

import {
  DEFAULT_DESIGN,
  getRandomFooterStyle,
} from "@/lib/brandpost/designSystem";

import {
  getRandomBackgroundKey,
} from "@/lib/r2";

export const runtime = "nodejs";

function getIndiaDate() {
  return new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone:
        "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).format(new Date());
}

function randomDesign({
  business,
  postNumber,
}) {
  const brandColor =
    /^#[0-9A-Fa-f]{6}$/.test(
      business.brandColor ||
        ""
    )
      ? business.brandColor
      : DEFAULT_DESIGN.accentColor;

  return {
    ...DEFAULT_DESIGN,

    accentColor:
      brandColor,

    footerHeight:
      240 +
      Math.floor(
        Math.random() * 41
      ),

    headlineY:
      380 +
      Math.floor(
        Math.random() * 80
      ),

    subtitleY:
      540 +
      Math.floor(
        Math.random() * 80
      ),

    ctaY:
      670 +
      Math.floor(
        Math.random() * 80
      ),

    textAlign:
      [
        "left",
        "center",
        "right",
      ][
        Math.floor(
          Math.random() * 3
        )
      ],
  };
}

function replaceCustomContent(
  business,
  generated,
  customContent
) {
  if (
    !customContent ||
    typeof customContent !==
      "object"
  ) {
    return generated;
  }

  return {
    ...generated,

    headline:
      customContent.headline ||
      generated.headline,

    subtitle:
      customContent.subtitle ||
      generated.subtitle,

    cta:
      customContent.cta ||
      generated.cta,

    primaryKeyword:
      customContent.primaryKeyword ||
      generated.primaryKeyword,

    secondaryKeywords:
      Array.isArray(
        customContent.secondaryKeywords
      )
        ? customContent.secondaryKeywords
        : generated.secondaryKeywords,
  };
}

export async function POST(
  request
) {
  try {
    const body =
      await request.json();

    const businessId =
      Number(
        body.businessId
      );

    const postCount =
      Math.max(
        1,
        Number(
          body.postCount
        ) || 2
      );

    const regenerate =
      Boolean(
        body.regenerate
      );

    const regeneratePostNumber =
      body.regeneratePostNumber
        ? Number(
            body.regeneratePostNumber
          )
        : null;

    const customContent =
      body.content || null;

    const incomingSettings =
      body.settings || {};

    if (!businessId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "businessId is required.",
        },
        {
          status: 400,
        }
      );
    }

    const [
      business,
    ] = await db
      .select()
      .from(
        businesses
      )
      .where(
        eq(
          businesses.id,
          businessId
        )
      )
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    const today =
      getIndiaDate();

    const [
      festival,
    ] = await db
      .select()
      .from(
        festivals
      )
      .where(
        and(
          eq(
            festivals.festivalDate,
            today
          ),
          eq(
            festivals.isActive,
            true
          )
        )
      )
      .limit(1);

    const existingPosts =
      await db
        .select()
        .from(
          brandPosts
        )
        .where(
          and(
            eq(
              brandPosts.businessId,
              businessId
            ),
            eq(
              brandPosts.postDate,
              today
            )
          )
        );

    const postNumbers =
      regenerate &&
      regeneratePostNumber
        ? [
            regeneratePostNumber,
          ]
        : Array.from(
            {
              length:
                postCount,
            },
            (_, index) =>
              index + 1
          );

    const result = [];

    for (
      const postNumber of
        postNumbers
    ) {
      const existing =
        existingPosts.find(
          (post) =>
            Number(
              post.postNumber
            ) ===
            postNumber
        );

      let content =
        festival
          ? generateFestivalContent(
              {
                business,
                festival,
                postNumber,
              }
            )
          : generateNormalContent(
              {
                business,
                date: today,
                postNumber,
              }
            );

      content =
        replaceCustomContent(
          business,
          content,
          regenerate
            ? customContent
            : null
        );

      const caption =
        generateCaption({
          business,
          content,
          festival,
        });

      const hashtags =
        generateHashtags({
          business,
          content,
          festival,
        });

      let backgroundR2Key =
        incomingSettings.backgroundKey ||
        null;

      if (
        incomingSettings.backgroundMode !==
          "custom" ||
        !backgroundR2Key
      ) {
        backgroundR2Key =
          await getRandomBackgroundKey();
      }

      const designConfig = {
        ...randomDesign({
          business,
          postNumber,
        }),

        ...(incomingSettings || {}),

        /*
         * Never let the API trust
         * unsupported random values.
         */
        backgroundMode:
          incomingSettings.backgroundMode ||
          "random",

        backgroundKey:
          backgroundR2Key,
      };

      const footerStyle =
        incomingSettings.footerStyle ||
        getRandomFooterStyle();

      const values = {
        businessId,

        postDate:
          today,

        postNumber,

        postType:
          content.postType,

        festivalId:
          festival?.id ||
          null,

        headline:
          content.headline,

        subtitle:
          content.subtitle,

        caption,

        hashtags,

        primaryKeyword:
          content.primaryKeyword,

        secondaryKeywords:
          content.secondaryKeywords,

        cta:
          content.cta,

        backgroundR2Key,

        footerStyle,

        designConfig,

        status:
          "generated",

        errorMessage:
          null,

        /*
         * Image gets generated by
         * the browser after this.
         */
        r2ObjectKey:
          existing?.r2ObjectKey ||
          null,

        updatedAt:
          new Date(),
      };

      let saved;

      if (existing) {
        const [
          updated,
        ] = await db
          .update(
            brandPosts
          )
          .set(values)
          .where(
            eq(
              brandPosts.id,
              existing.id
            )
          )
          .returning();

        saved = updated;
      } else {
        const [
          inserted,
        ] = await db
          .insert(
            brandPosts
          )
          .values(values)
          .returning();

        saved = inserted;
      }

      result.push(saved);
    }

    return NextResponse.json({
      success: true,

      date: today,

      regenerate,

      posts:
        result.sort(
          (a, b) =>
            Number(
              a.postNumber
            ) -
            Number(
              b.postNumber
            )
        ),
    });
  } catch (error) {
    console.error(
      "BRANDPOST GENERATE ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to generate BrandSync posts.",
      },
      {
        status: 500,
      }
    );
  }
}