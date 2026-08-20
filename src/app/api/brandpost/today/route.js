import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";

import {
  brandPosts,
} from "@/db/schema";

export const runtime = "nodejs";

/*
|--------------------------------------------------------------------------
| SERVER-SIDE R2 PUBLIC URL
|--------------------------------------------------------------------------
|
| Keep this ONLY in .env.local:
|
| R2_PUBLIC_URL=https://pub-feb6d05f9725426aa7f164bb37660744.r2.dev/brandsync-posts
|
*/

const R2_PUBLIC_URL = (
  process.env.R2_PUBLIC_URL || ""
).replace(/\/+$/, "");

/*
|--------------------------------------------------------------------------
| BUILD PUBLIC BACKGROUND URL
|--------------------------------------------------------------------------
*/

function buildBackgroundPublicUrl(
  key
) {
  if (!key) {
    return null;
  }

  /*
   * If the DB already contains a complete URL,
   * return it directly.
   */
  if (
    /^https?:\/\//i.test(key)
  ) {
    return key;
  }

  if (!R2_PUBLIC_URL) {
    console.error(
      "R2_PUBLIC_URL is not configured."
    );

    return null;
  }

  let cleanKey = String(
    key
  ).replace(/^\/+/, "");

  /*
   * Prevent:
   *
   * .../brandsync-posts/brandsync-posts/...
   */
  if (
    cleanKey.startsWith(
      "brandsync-posts/"
    )
  ) {
    cleanKey =
      cleanKey.replace(
        /^brandsync-posts\//,
        ""
      );
  }

  return `${R2_PUBLIC_URL}/${cleanKey}`;
}

/*
|--------------------------------------------------------------------------
| GET TODAY POSTS
|--------------------------------------------------------------------------
*/

export async function GET(
  request
) {
  try {
    const {
      searchParams,
    } = new URL(
      request.url
    );

    const businessId = Number(
      searchParams.get(
        "businessId"
      )
    );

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

    /*
     * India date
     */
    const today =
      new Intl.DateTimeFormat(
        "en-CA",
        {
          timeZone:
            "Asia/Kolkata",
        }
      ).format(
        new Date()
      );

    /*
     * Fetch posts
     */
    const posts =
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

    /*
     * Sort posts
     */
    const sortedPosts =
      posts.sort(
        (a, b) =>
          Number(
            a.postNumber ||
              1
          ) -
          Number(
            b.postNumber ||
              1
          )
      );

    /*
     * Add public R2 URL
     * without exposing R2_PUBLIC_URL
     * to the browser.
     */
    const postsWithUrls =
      sortedPosts.map(
        (post) => ({
          ...post,

          backgroundPublicUrl:
            buildBackgroundPublicUrl(
              post.backgroundR2Key
            ),
        })
      );

    return NextResponse.json({
      success: true,

      date: today,

      posts:
        postsWithUrls,
    });
  } catch (error) {
    console.error(
      "TODAY POSTS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,

        error:
          error?.message ||
          "Failed to load today's posts.",
      },
      {
        status: 500,
      }
    );
  }
}