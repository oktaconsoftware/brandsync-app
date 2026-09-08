import { NextResponse } from "next/server";
import { uploadToR2, deleteFromR2, getBackgroundPublicUrl } from "@/lib/websiteBuilderR2";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

export const runtime = "nodejs";

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

/* =========================================================
   POST /api/websitecard/upload
   Upload compressed Website Builder image to Cloudflare R2
   R2 Object Key structure: website/{businessId}/{filename}
   Public URL generated via getBackgroundPublicUrl
========================================================= */
export async function POST(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ success: false, error: "Business not found" }, { status: 404 });
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const rawFolder = formData.get("folder") || "general";

    if (!file || typeof file === "string") {
      return NextResponse.json({ success: false, error: "Image file is required" }, { status: 400 });
    }

    const mimeType = file.type ? file.type.toLowerCase() : "image/webp";
    if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
      return NextResponse.json(
        { success: false, error: "Invalid file type. Only JPEG, PNG, and WEBP images are supported." },
        { status: 400 }
      );
    }

    // 10MB safety limit
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: "File size exceeds 10MB limit." },
        { status: 400 }
      );
    }

    const cleanFolder = String(rawFolder).toLowerCase().trim();

    const originalName = file.name || "image.webp";
    let extension = originalName.split(".").pop().toLowerCase() || "webp";
    if (mimeType === "image/webp") {
      extension = "webp";
    }

    const cleanBaseName = originalName
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .slice(0, 30);

    const timestamp = Date.now();
    let fileName = "";

    if (cleanFolder === "logo") {
      fileName = `logo.webp`;
    } else if (cleanFolder === "hero") {
      fileName = `hero.webp`;
    } else if (cleanFolder === "services" || cleanFolder === "service") {
      fileName = `service-${timestamp}-${cleanBaseName || "img"}.${extension}`;
    } else if (cleanFolder === "products" || cleanFolder === "product") {
      fileName = `product-${timestamp}-${cleanBaseName || "img"}.${extension}`;
    } else if (cleanFolder === "gallery") {
      fileName = `gallery-${timestamp}-${cleanBaseName || "img"}.${extension}`;
    } else {
      fileName = `${cleanFolder}-${timestamp}-${cleanBaseName || "img"}.${extension}`;
    }

    // Exact key path required inside bucket: website/{businessId}/{filename}
    const r2Key = `website/${biz.id}/${fileName}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    await uploadToR2({
      key: r2Key,
      body: buffer,
      contentType: mimeType,
      cacheControl: "public, max-age=31536000",
    });

    // Public URL format for R2 bucket
    const dbKey = `brandsync-posts/${r2Key}`;
    const publicUrl = getBackgroundPublicUrl(dbKey);

    return NextResponse.json({
      success: true,
      key: dbKey,
      url: publicUrl,
    });
  } catch (err) {
    console.error("[POST /api/websitecard/upload]", err);
    return NextResponse.json({ success: false, error: err.message || "Failed to upload image" }, { status: 500 });
  }
}

/* =========================================================
   DELETE /api/websitecard/upload
   Delete Website Builder image from Cloudflare R2
   Verifies ownership: key MUST start with website/{authenticatedBusinessId}/
========================================================= */
export async function DELETE(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ success: false, error: "Business not found" }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const rawKey = searchParams.get("key");

    if (!rawKey) {
      return NextResponse.json({ success: false, error: "R2 object key is required" }, { status: 400 });
    }

    const cleanKey = String(rawKey).replace(/^brandsync-posts\//, "").replace(/^\/+/, "");

    // Ownership Verification: Key must strictly start with website/{biz.id}/
    const expectedPrefix = `website/${biz.id}/`;
    if (!cleanKey.startsWith(expectedPrefix)) {
      // Original business logo from businesses table or non-website image:
      // Return success with skipped flag so reference is cleanly removed from Website Builder without deleting original R2 file or throwing errors.
      return NextResponse.json({
        success: true,
        skipped: true,
        message: "Original business image preserved. Reference removed from Website Builder.",
      });
    }

    await deleteFromR2(cleanKey);

    return NextResponse.json({ success: true, deletedKey: cleanKey });
  } catch (err) {
    console.error("[DELETE /api/websitecard/upload]", err);
    return NextResponse.json({ success: false, error: "Failed to delete image from R2" }, { status: 500 });
  }
}


