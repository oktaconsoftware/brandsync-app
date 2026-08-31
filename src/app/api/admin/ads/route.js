import { NextResponse } from "next/server";
import { db } from "@/db";
import { brandsyncAds } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { uploadToR2, deleteFromR2, getBackgroundPublicUrl } from "@/lib/r2";
import crypto from "crypto";

const MAX_FILE_SIZE = 100 * 1024; // 100 KB

export async function GET(request) {
  try {
    const ads = await db
      .select()
      .from(brandsyncAds)
      .orderBy(desc(brandsyncAds.createdAt));

    return NextResponse.json({ success: true, ads }, { status: 200 });
  } catch (error) {
    console.error("Error fetching advertisements:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let uploadedKey = null;
  try {
    const formData = await request.formData();
    const title = formData.get("title");
    const description = formData.get("description");
    const href = formData.get("href");
    const status = "active";
    const imageFile = formData.get("image");

    if (!title || typeof title !== "string" || title.trim() === "") {
      return NextResponse.json(
        { success: false, message: "Title is required" },
        { status: 400 }
      );
    }

    if (title.length > 255) {
      return NextResponse.json(
        { success: false, message: "Title must be 255 characters or less" },
        { status: 400 }
      );
    }

    if (!imageFile || typeof imageFile === "string") {
      return NextResponse.json(
        { success: false, message: "Advertisement image is required" },
        { status: 400 }
      );
    }

    if (imageFile.type !== "image/png" && imageFile.type !== "image/jpeg") {
      return NextResponse.json(
        { success: false, message: "Only PNG, JPG or JPEG images are allowed." },
        { status: 400 }
      );
    }

    if (imageFile.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "Image size must be 100 KB or less." },
        { status: 400 }
      );
    }

    console.log("[ADS API] Received image:", {
      name: imageFile?.name,
      type: imageFile?.type,
      size: imageFile?.size,
    });

    const ext = imageFile.type === "image/png" ? "png" : "jpg";
    const buffer = Buffer.from(await imageFile.arrayBuffer());
    
    console.log("[ADS API] Buffer size:", buffer.length);

    const fileUid = crypto.randomUUID();
    const uploadKey = `brandsync-Ads/${fileUid}.${ext}`;
    const dbKey = `brandsync-posts/brandsync-Ads/${fileUid}.${ext}`;

    uploadedKey = uploadKey;

    await uploadToR2({
      key: uploadKey,
      body: buffer,
      contentType: imageFile.type,
      cacheControl: "public, max-age=31536000",
    });

    const imageUrl = getBackgroundPublicUrl(dbKey);
    console.log("[ADS R2] Key:", dbKey);
    console.log("[ADS R2] Generated URL:", imageUrl);

    let newAd;
    try {
      const [inserted] = await db
        .insert(brandsyncAds)
        .values({
          title: title.trim(),
          description: description ? description.trim() : null,
          imageUrl,
          imageR2Key: dbKey,
          href: href ? href.trim() : null,
          status,
        })
        .returning();
      newAd = inserted;

      console.log("[ADS DB] Saved advertisement:", {
        id: newAd.id,
        imageUrl: newAd.imageUrl,
        imageR2Key: newAd.imageR2Key,
      });
    } catch (dbError) {
      if (uploadedKey) {
        try {
          await deleteFromR2(uploadedKey);
        } catch (cleanupErr) {
          console.error("Failed to cleanup R2 object after DB failure:", cleanupErr);
        }
      }
      throw dbError;
    }

    return NextResponse.json(
      {
        success: true,
        message: "Advertisement created successfully",
        ad: newAd,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating advertisement:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}