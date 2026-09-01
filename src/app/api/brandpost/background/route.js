import { NextResponse } from "next/server";
import {
  GetObjectCommand,
} from "@aws-sdk/client-s3";

import {
  r2Client,
  getR2Bucket,
} from "../../../../lib/brandpost/template/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const { searchParams } =
      new URL(request.url);

    const key =
      searchParams.get("key");

    if (!key) {
      return new NextResponse(
        "Missing R2 object key.",
        {
          status: 400,
        }
      );
    }

    const cleanKey = String(key)
      .trim()
      .replace(/^\/+/, "");

    if (!cleanKey) {
      return new NextResponse(
        "Invalid R2 object key.",
        {
          status: 400,
        }
      );
    }

    const object =
      await r2Client.send(
        new GetObjectCommand({
          Bucket: getR2Bucket(),
          Key: cleanKey,
        })
      );

    if (!object?.Body) {
      return new NextResponse(
        "R2 object not found.",
        {
          status: 404,
        }
      );
    }

    const arrayBuffer =
      await object.Body.transformToByteArray();

    return new NextResponse(
      Buffer.from(arrayBuffer),
      {
        status: 200,
        headers: {
          "Content-Type":
            object.ContentType ||
            "image/webp",

          "Cache-Control":
            "public, max-age=31536000, immutable",

          "Content-Length":
            String(arrayBuffer.length),
        },
      }
    );
  } catch (error) {
    console.error(
      "BRANDPOST R2 IMAGE ERROR:",
      error
    );

    return new NextResponse(
      "Unable to load template image.",
      {
        status: 404,
      }
    );
  }
}