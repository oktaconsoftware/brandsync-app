import { NextResponse } from "next/server";

import {
  uploadToR2,
} from "@/lib/r2";

import {
  db,
} from "@/db";

import {
  brandPosts,
} from "@/db/schema";

import {
  eq,
} from "drizzle-orm";

export const runtime =
  "nodejs";

export async function POST(
  request
) {
  try {
    const formData =
      await request.formData();

    const postId =
      Number(
        formData.get(
          "postId"
        )
      );

    const file =
      formData.get("file");

    if (!postId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "postId is required.",
        },
        { status: 400 }
      );
    }

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          error:
            "PNG file is required.",
        },
        { status: 400 }
      );
    }

    const [
      post,
    ] = await db
      .select()
      .from(
        brandPosts
      )
      .where(
        eq(
          brandPosts.id,
          postId
        )
      )
      .limit(1);

    if (!post) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Post not found.",
        },
        { status: 404 }
      );
    }

    const now =
      Date.now();

    const key =
      `generated/business/${post.businessId}/${post.postDate.slice(0, 4)}/${post.postDate.slice(5, 7)}/${post.postDate}-post-${post.postNumber}-${now}.png`;

    const buffer =
      Buffer.from(
        await file.arrayBuffer()
      );

    await uploadToR2({
      key,

      body:
        buffer,

      contentType:
        "image/png",

      cacheControl:
        "public, max-age=31536000, immutable",
    });

    const [
      updated,
    ] = await db
      .update(
        brandPosts
      )
      .set({
        r2ObjectKey:
          key,

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          brandPosts.id,
          postId
        )
      )
      .returning();

    return NextResponse.json({
      success: true,

      key,

      post: updated,
    });
  } catch (error) {
    console.error(
      "SAVE BRANDPOST IMAGE ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to save poster.",
      },
      {
        status: 500,
      }
    );
  }
}