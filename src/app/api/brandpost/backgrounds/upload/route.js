import { NextResponse } from "next/server";
import crypto from "crypto";

import {
  uploadToR2,
} from "@/lib/r2";

export const runtime =
  "nodejs";

const ALLOWED = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

export async function POST(
  request
) {
  try {
    const formData =
      await request.formData();

    const file =
      formData.get("file");

    const businessId =
      Number(
        formData.get(
          "businessId"
        )
      );

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          error:
            "File is required.",
        },
        { status: 400 }
      );
    }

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

    if (!ALLOWED[file.type]) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Only PNG, JPG or WebP images are allowed.",
        },
        { status: 400 }
      );
    }

    if (
      file.size >
      10 * 1024 * 1024
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Maximum size is 10MB.",
        },
        { status: 400 }
      );
    }

    const extension =
      ALLOWED[file.type];

    const filename =
      `${Date.now()}-${crypto
        .randomBytes(8)
        .toString(
          "hex"
        )}.${extension}`;

    const key =
      `backgrounds/custom/business-${businessId}/${filename}`;

    const buffer =
      Buffer.from(
        await file.arrayBuffer()
      );

    await uploadToR2({
      key,
      body: buffer,
      contentType:
        file.type,
      cacheControl:
        "public, max-age=31536000, immutable",
    });

    const publicBase =
      process.env.R2_PUBLIC_URL
        ?.replace(
          /\/+$/,
          ""
        );

    return NextResponse.json({
      success: true,

      key,

      r2ObjectKey:
        key,

      publicUrl:
        publicBase
          ? `${publicBase}/${key}`
          : null,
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
          "Background upload failed.",
      },
      {
        status: 500,
      }
    );
  }
}