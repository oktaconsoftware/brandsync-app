import { db } from "@/db";
import { brandPosts } from "@/db/schema";
import { eq } from "drizzle-orm";

import { getR2Object } from "@/lib/r2";

export const runtime = "nodejs";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const postId = Number(id);

    if (!postId) {
      return new Response(
        "Invalid post ID",
        { status: 400 }
      );
    }

    const [post] = await db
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
      return new Response(
        "Post not found",
        { status: 404 }
      );
    }

    if (!post.r2ObjectKey) {
      return new Response(
        "Poster not available",
        { status: 404 }
      );
    }

    const image =
      await getR2Object(
        post.r2ObjectKey
      );

    return new Response(
      image,
      {
        status: 200,

        headers: {
          "Content-Type":
            "image/webp",

          "Content-Disposition":
            `attachment; filename="brandsync-post-${post.postNumber || 1}.webp"`,

          "Cache-Control":
            "private, max-age=60",
        },
      }
    );
  } catch (error) {
    console.error(
      "POST IMAGE ERROR:",
      error
    );

    return new Response(
      "Failed to get poster",
      { status: 500 }
    );
  }
}