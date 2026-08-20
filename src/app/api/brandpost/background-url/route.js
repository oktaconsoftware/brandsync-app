import { NextResponse } from "next/server";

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
      return NextResponse.json(
        {
          success: false,
          error: "Missing background key.",
        },
        { status: 400 }
      );
    }

    if (!R2_PUBLIC_URL) {
      return NextResponse.json(
        {
          success: false,
          error:
            "R2_PUBLIC_URL is not configured.",
        },
        { status: 500 }
      );
    }

    if (
      /^https?:\/\//i.test(key)
    ) {
      return NextResponse.json({
        success: true,
        publicUrl: key,
      });
    }

    const cleanKey =
      String(key)
        .replace(/^\/+/, "")
        .replace(
          /^brandsync-posts\//,
          ""
        );

    const publicUrl =
      `${R2_PUBLIC_URL}/${cleanKey}`;

    return NextResponse.json({
      success: true,
      publicUrl,
    });
  } catch (error) {
    console.error(
      "BACKGROUND URL ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to create background URL.",
      },
      { status: 500 }
    );
  }
}