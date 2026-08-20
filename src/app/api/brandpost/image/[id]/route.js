import { NextResponse } from "next/server";

import { db } from "@/db";

import {
  brandPosts,
} from "@/db/schema";

import {
  eq,
} from "drizzle-orm";

import {
  getR2Object,
} from "@/lib/r2";

export const runtime =
  "nodejs";

export async function GET(
  request,
  { params }
) {
  try {
    const { id } =
      await params;

    const postId =
      Number(id);

    if (!postId) {
      return new NextResponse(
        "Invalid post ID",
        {
          status: 400,
        }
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
      return new NextResponse(
        "Post not found",
        {
          status: 404,
        }
      );
    }

    if (!post.r2ObjectKey) {
      return new NextResponse(
        "Poster has not been saved yet",
        {
          status: 404,
        }
      );
    }

    const buffer =
      await getR2Object(
        post.r2ObjectKey
      );

    return new NextResponse(
      buffer,
      {
        status: 200,

        headers: {
          "Content-Type":
            "image/png",

          "Content-Disposition":
            `attachment; filename="brandsync-${post.postDate}-post-${post.postNumber || 1}.png"`,

          "Cache-Control":
            "no-store",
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
        "Failed to get poster.",
      {
        status: 500,
      }
    );
  }
}