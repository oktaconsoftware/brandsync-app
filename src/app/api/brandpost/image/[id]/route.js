import { NextResponse } from "next/server";

import { db } from "@/db";
import { brandPosts } from "@/db/schema";

import { eq } from "drizzle-orm";

import {
  getR2Object,
} from "@/lib/r2";

export const runtime = "nodejs";

export async function GET(
  request,
  { params }
) {
  try {
    const { id } = await params;

    const postId = Number(id);

    if (
      !postId ||
      Number.isNaN(postId)
    ) {
      return new NextResponse(
        "Invalid post ID",
        {
          status: 400,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | GET POST
    |--------------------------------------------------------------------------
    */

    const [post] =
      await db
        .select()
        .from(brandPosts)
        .where(
          eq(
            brandPosts.id,
            postId
          )
        )
        .limit(1);

    if (!post) {
      return new NextResponse(
        "Brand post not found",
        {
          status: 404,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | R2 OBJECT
    |--------------------------------------------------------------------------
    */

    if (!post.r2ObjectKey) {
      return new NextResponse(
        "Poster image is not available",
        {
          status: 404,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | DOWNLOAD IMAGE FROM R2
    |--------------------------------------------------------------------------
    */

    const imageBuffer =
      await getR2Object(
        post.r2ObjectKey
      );

    if (
      !imageBuffer ||
      imageBuffer.length === 0
    ) {
      return new NextResponse(
        "Poster image is empty",
        {
          status: 404,
        }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | FORMAT
    |--------------------------------------------------------------------------
    */

    const url =
      new URL(request.url);

    const format =
      (
        url.searchParams.get(
          "format"
        ) || "png"
      ).toLowerCase();

    const contentType =
      format === "png"
        ? "image/png"
        : format === "webp"
          ? "image/webp"
          : "image/png";

    /*
    |--------------------------------------------------------------------------
    | FILENAME
    |--------------------------------------------------------------------------
    */

    const safeDate =
      post.postDate ||
      "post";

    const safePostNumber =
      post.postNumber ||
      1;

    const filename =
      `brandsync-${safeDate}-post-${safePostNumber}.png`;

    /*
    |--------------------------------------------------------------------------
    | RESPONSE
    |--------------------------------------------------------------------------
    */

    return new NextResponse(
      imageBuffer,
      {
        status: 200,

        headers: {
          "Content-Type":
            contentType,

          "Content-Length":
            String(
              imageBuffer.length
            ),

          "Content-Disposition":
            `attachment; filename="${filename}"`,

          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",

          Pragma: "no-cache",

          Expires: "0",
        },
      }
    );
  } catch (error) {
    console.error(
      "BRANDPOST IMAGE ERROR:",
      error
    );

    return new NextResponse(
      error?.message ||
        "Failed to download poster image",
      {
        status: 500,
      }
    );
  }
}