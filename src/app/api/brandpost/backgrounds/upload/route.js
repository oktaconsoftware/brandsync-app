import { NextResponse } from "next/server";
import crypto from "crypto";

import { uploadToR2 } from "@/lib/r2";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

export async function POST(request) {
  try {
    const formData =
      await request.formData();

    const file =
      formData.get("file");

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          error: "No image file was uploaded.",
        },
        { status: 400 }
      );
    }

    if (
      typeof file.arrayBuffer !==
      "function"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid uploaded file.",
        },
        { status: 400 }
      );
    }

    const contentType =
      file.type;

    if (
      !ALLOWED_TYPES[
        contentType
      ]
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Only PNG, JPG/JPEG and WebP images are allowed.",
        },
        { status: 400 }
      );
    }

    if (
      file.size >
      MAX_FILE_SIZE
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Maximum background image size is 10MB.",
        },
        { status: 400 }
      );
    }

    /*
     * Get authenticated user's business.
     *
     * Change this section if your application
     * uses a different auth/session helper.
     */
    const businessId =
      formData.get("businessId");

    if (!businessId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "businessId is required.",
        },
        { status: 400 }
      );
    }

    const extension =
      ALLOWED_TYPES[
        contentType
      ];

    const uniqueName =
      `${Date.now()}-${crypto
        .randomBytes(8)
        .toString("hex")}.${extension}`;

    const key =
      `backgrounds/custom/business-${businessId}/${uniqueName}`;

    const buffer =
      Buffer.from(
        await file.arrayBuffer()
      );

    await uploadToR2({
      key,
      body: buffer,
      contentType,
      cacheControl:
        "public, max-age=31536000, immutable",
    });

    /*
     * Optional public URL.
     * Useful for preview.
     */
    const publicBase =
      process.env.R2_PUBLIC_URL
        ?.replace(/\/+$/, "");

    const publicUrl =
      publicBase
        ? `${publicBase}/${key}`
        : null;

    return NextResponse.json({
      success: true,
      key,
      r2ObjectKey: key,
      publicUrl,
    });
  } catch (error) {
    console.error(
      "BACKGROUND UPLOAD ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to upload background image.",
      },
      { status: 500 }
    );
  }
}