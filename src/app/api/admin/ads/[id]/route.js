// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { brandsyncAds } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { uploadToR2, deleteFromR2, getBackgroundPublicUrl } from "@/lib/r2";
// import crypto from "crypto";

// const MAX_FILE_SIZE = 50 * 1024;

// export async function GET(request, { params }) {
//   try {
//     const resolvedParams = await params;
//     const id = parseInt(resolvedParams.id, 10);
//     if (isNaN(id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid advertisement ID" },
//         { status: 400 }
//       );
//     }

//     const [ad] = await db
//       .select()
//       .from(brandsyncAds)
//       .where(eq(brandsyncAds.id, id));

//     if (!ad) {
//       return NextResponse.json(
//         { success: false, message: "Advertisement not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({ success: true, ad }, { status: 200 });
//   } catch (error) {
//     console.error("Error fetching advertisement:", error);
//     return NextResponse.json(
//       { success: false, message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// export async function PUT(request, { params }) {
//   let newUploadedKey = null;
//   try {
//     const resolvedParams = await params;
//     const id = parseInt(resolvedParams.id, 10);
//     if (isNaN(id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid advertisement ID" },
//         { status: 400 }
//       );
//     }

//     const [existingAd] = await db
//       .select()
//       .from(brandsyncAds)
//       .where(eq(brandsyncAds.id, id));

//     if (!existingAd) {
//       return NextResponse.json(
//         { success: false, message: "Advertisement not found" },
//         { status: 404 }
//       );
//     }

//     const formData = await request.formData();
//     const title = formData.get("title");
//     const description = formData.get("description");
//     const href = formData.get("href");
//     const imageFile = formData.get("image");

//     const statusVal = formData.get("status");
//     let status = existingAd.status;
//     if (statusVal !== null && statusVal !== undefined) {
//       if (!["active", "inactive"].includes(statusVal)) {
//         return NextResponse.json(
//           { success: false, message: "Invalid status value. Allowed values are 'active' or 'inactive'." },
//           { status: 400 }
//         );
//       }
//       status = statusVal;
//     }

//     if (!title || typeof title !== "string" || title.trim() === "") {
//       return NextResponse.json(
//         { success: false, message: "Title is required" },
//         { status: 400 }
//       );
//     }

//     if (title.length > 255) {
//       return NextResponse.json(
//         { success: false, message: "Title must be 255 characters or less" },
//         { status: 400 }
//       );
//     }

//     let imageUrl = existingAd.imageUrl;
//     let imageR2Key = existingAd.imageR2Key;

//     const hasNewImage = imageFile && typeof imageFile !== "string" && imageFile.size > 0;

//     if (hasNewImage) {
//       if (imageFile.type !== "image/png" && imageFile.type !== "image/jpeg") {
//         return NextResponse.json(
//           { success: false, message: "Only PNG, JPG or JPEG images are allowed." },
//           { status: 400 }
//         );
//       }

//       if (imageFile.size > MAX_FILE_SIZE) {
//         return NextResponse.json(
//           { success: false, message: "Image size must be 50 KB or less." },
//           { status: 400 }
//         );
//       }

//       if (imageR2Key && !imageR2Key.startsWith("brandsync-Ads/")) {
//         return NextResponse.json(
//           { success: false, message: "Invalid existing advertisement storage path" },
//           { status: 400 }
//         );
//       }

//       const ext = imageFile.type === "image/png" ? "png" : "jpg";
//       const buffer = Buffer.from(await imageFile.arrayBuffer());
//       const now = new Date();
//       const year = now.getFullYear();
//       const month = String(now.getMonth() + 1).padStart(2, "0");
//       const fileUuid = crypto.randomUUID();
//       const newKey = `brandsync-Ads/${year}/${month}/${fileUuid}.${ext}`;

//       newUploadedKey = newKey;

//       await uploadToR2({
//         key: newKey,
//         body: buffer,
//         contentType: imageFile.type,
//         cacheControl: "public, max-age=31536000",
//       });

//       imageUrl = getBackgroundPublicUrl(newKey);
//       imageR2Key = newKey;
//     }

//     let updatedAd;
//     try {
//       const [updated] = await db
//         .update(brandsyncAds)
//         .set({
//           title: title.trim(),
//           description: description !== null && description !== undefined ? description.trim() : existingAd.description,
//           imageUrl,
//           imageR2Key,
//           href: href !== null && href !== undefined ? href.trim() : existingAd.href,
//           status,
//           updatedAt: new Date(),
//         })
//         .where(eq(brandsyncAds.id, id))
//         .returning();

//       updatedAd = updated;
//     } catch (dbError) {
//       if (newUploadedKey) {
//         try {
//           await deleteFromR2(newUploadedKey);
//         } catch (cleanupErr) {
//           console.error("Failed to cleanup new R2 object after DB failure:", cleanupErr);
//         }
//       }
//       throw dbError;
//     }

//     if (hasNewImage && existingAd.imageR2Key && existingAd.imageR2Key !== imageR2Key) {
//       if (!existingAd.imageR2Key.startsWith("brandsync-Ads/")) {
//         return NextResponse.json(
//           { success: false, message: "Invalid storage path safety violation" },
//           { status: 400 }
//         );
//       }
//       try {
//         await deleteFromR2(existingAd.imageR2Key);
//       } catch (delErr) {
//         console.error("Failed to delete old R2 advertisement image:", delErr);
//       }
//     }

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Advertisement updated successfully",
//         ad: updatedAd,
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("Error updating advertisement:", error);
//     return NextResponse.json(
//       { success: false, message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// export async function DELETE(request, { params }) {
//   try {
//     const resolvedParams = await params;
//     const id = parseInt(resolvedParams.id, 10);
//     if (isNaN(id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid advertisement ID" },
//         { status: 400 }
//       );
//     }

//     const [ad] = await db
//       .select()
//       .from(brandsyncAds)
//       .where(eq(brandsyncAds.id, id));

//     if (!ad) {
//       return NextResponse.json(
//         { success: false, message: "Advertisement not found" },
//         { status: 404 }
//       );
//     }

//     if (ad.imageR2Key) {
//       if (!ad.imageR2Key.startsWith("brandsync-Ads/")) {
//         return NextResponse.json(
//           { success: false, message: "Invalid advertisement storage path" },
//           { status: 400 }
//         );
//       }
//       try {
//         await deleteFromR2(ad.imageR2Key);
//       } catch (r2Err) {
//         console.error("R2 deletion warning (proceeding with DB delete):", r2Err);
//       }
//     }

//     await db.delete(brandsyncAds).where(eq(brandsyncAds.id, id));

//     return NextResponse.json(
//       { success: true, message: "Advertisement deleted successfully" },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("Error deleting advertisement:", error);
//     return NextResponse.json(
//       { success: false, message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }