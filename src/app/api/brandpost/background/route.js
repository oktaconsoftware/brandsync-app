import { NextResponse } from "next/server";

export const runtime = "nodejs";

const R2_PUBLIC_URL = (
  process.env.R2_PUBLIC_URL || ""
).replace(/\/+$/, "");

export async function GET(request) {
  try {
    const { searchParams } =
      new URL(request.url);

    const key =
      searchParams.get("key");

    if (!key) {
      return new NextResponse(
        "Missing background key.",
        {
          status: 400,
        }
      );
    }

    if (!R2_PUBLIC_URL) {
      return new NextResponse(
        "R2_PUBLIC_URL is not configured.",
        {
          status: 500,
        }
      );
    }

    let cleanKey = String(key)
      .trim()
      .replace(/^\/+/, "");

    /*
     * Prevent duplicated bucket prefix.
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

    /*
     * Only allow image files through
     * this proxy.
     */
    const lowerKey =
      cleanKey.toLowerCase();

    const allowedExtensions = [
      ".png",
      ".jpg",
      ".jpeg",
      ".webp",
      ".gif",
    ];

    const isImage =
      allowedExtensions.some(
        (extension) =>
          lowerKey.endsWith(
            extension
          )
      );

    if (!isImage) {
      return new NextResponse(
        "Invalid background file type.",
        {
          status: 400,
        }
      );
    }

    const imageUrl =
      `${R2_PUBLIC_URL}/${cleanKey}`;

    console.log(
      "BRANDPOST IMAGE PROXY:",
      imageUrl
    );

    const response =
      await fetch(imageUrl, {
        cache: "no-store",
      });

    if (!response.ok) {
      console.error(
        "R2 IMAGE FETCH FAILED:",
        response.status,
        imageUrl
      );

      return new NextResponse(
        "Background image not found.",
        {
          status:
            response.status === 404
              ? 404
              : 502,
        }
      );
    }

    const contentType =
      response.headers.get(
        "content-type"
      ) ||
      "image/png";

    const arrayBuffer =
      await response.arrayBuffer();

    return new NextResponse(
      arrayBuffer,
      {
        status: 200,

        headers: {
          "Content-Type":
            contentType,

          "Cache-Control":
            "public, max-age=31536000, immutable",

          /*
           * Same-origin doesn't need this
           * for normal rendering, but it
           * also makes the response safe
           * for canvas/image processing.
           */
          "Access-Control-Allow-Origin":
            "*",
        },
      }
    );
  } catch (error) {
    console.error(
      "BRANDPOST BACKGROUND PROXY ERROR:",
      error
    );

    return new NextResponse(
      "Unable to load background image.",
      {
        status: 500,
      }
    );
  }
}