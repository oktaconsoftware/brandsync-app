import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/* =========================================================
   Website Builder Dedicated Cloudflare R2 Client & Logic
   Environment variables reused from .env:
   - R2_BUCKET_NAME
   - R2_ENDPOINT
   - R2_ACCESS_KEY_ID
   - R2_SECRET_ACCESS_KEY
   - R2_PUBLIC_URL
========================================================= */

const bucketName = process.env.R2_BUCKET_NAME || "placeholder-bucket";
const r2Endpoint = process.env.R2_ENDPOINT || "https://placeholder-endpoint.r2.cloudflarestorage.com";

const websiteBuilderR2Client = new S3Client({
  region: "auto",
  endpoint: r2Endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
  },
});

export async function uploadToR2({
  key,
  body,
  contentType,
  cacheControl,
}) {
  if (!key) {
    throw new Error("R2 object key is required for upload.");
  }

  await websiteBuilderR2Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: cacheControl || "public, max-age=31536000",
    })
  );

  return key;
}

export async function getR2Object(key) {
  if (!key) {
    throw new Error("R2 object key is required.");
  }

  const result = await websiteBuilderR2Client.send(
    new GetObjectCommand({
      Bucket: bucketName,
      Key: key,
    })
  );

  if (!result.Body) {
    throw new Error(`R2 object has no body: ${key}`);
  }

  return Buffer.from(await result.Body.transformToByteArray());
}

export async function getR2SignedUrl(key, expiresIn = 900) {
  if (!key) {
    throw new Error("R2 object key is required.");
  }

  return getSignedUrl(
    websiteBuilderR2Client,
    new GetObjectCommand({
      Bucket: bucketName,
      Key: key,
    }),
    { expiresIn }
  );
}

export async function deleteFromR2(key) {
  if (!key) {
    return;
  }

  await websiteBuilderR2Client.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    })
  );
}

export function getBackgroundPublicUrl(key) {
  const publicBaseUrl = process.env.R2_PUBLIC_URL || "https://placeholder-public.com";
  const cleanBase = publicBaseUrl.replace(/\/+$/, "");
  const cleanKey = String(key || "").replace(/^\/+/, "");
  return `${cleanBase}/${cleanKey}`;
}

/* =========================================================
   PERMANENT WEBSITE R2 CLEANUP
   Deletes ALL R2 objects belonging to a business's website
   Prefix strictly scoped to: website/{businessId}/
   Also cleans any explicit DB image references belonging to this website.
========================================================= */
export async function deleteWebsiteR2Data(businessId, explicitKeys = []) {
  if (!businessId) {
    return { success: false, deletedCount: 0, errors: ["businessId is required"] };
  }

  const prefix = `website/${businessId}/`;
  const keysToDelete = new Set();
  const errors = [];

  // 1. Process explicit keys passed from DB records
  for (const raw of explicitKeys) {
    if (!raw) continue;
    let clean = String(raw).trim();
    if (clean.startsWith("http://") || clean.startsWith("https://")) {
      try {
        clean = new URL(clean).pathname;
      } catch (e) {}
    }
    clean = clean.replace(/^\/+/, "").replace(/^brandsync-posts\//, "").replace(/^\/+/, "");
    // Strictly verify prefix belongs to this business
    if (clean.startsWith(prefix)) {
      keysToDelete.add(clean);
    }
  }

  // 2. Scan R2 bucket for all objects under website/${businessId}/
  try {
    let isTruncated = true;
    let continuationToken = undefined;

    while (isTruncated) {
      const listCmd = new ListObjectsV2Command({
        Bucket: bucketName,
        Prefix: prefix,
        ContinuationToken: continuationToken,
      });

      const listRes = await websiteBuilderR2Client.send(listCmd);
      if (listRes.Contents && listRes.Contents.length > 0) {
        for (const item of listRes.Contents) {
          if (item.Key && item.Key.startsWith(prefix)) {
            keysToDelete.add(item.Key);
          }
        }
      }

      isTruncated = Boolean(listRes.IsTruncated);
      continuationToken = listRes.NextContinuationToken;
    }
  } catch (err) {
    console.warn(`[deleteWebsiteR2Data] ListObjects failed for prefix ${prefix}:`, err.message);
    errors.push(`Listing R2 objects failed: ${err.message}`);
  }

  // 3. Delete all identified website keys
  let deletedCount = 0;
  const keyList = Array.from(keysToDelete);

  for (const key of keyList) {
    try {
      await websiteBuilderR2Client.send(
        new DeleteObjectCommand({
          Bucket: bucketName,
          Key: key,
        })
      );
      deletedCount++;
    } catch (delErr) {
      console.warn(`[deleteWebsiteR2Data] Delete failed for key ${key}:`, delErr.message);
      errors.push(`Failed to delete ${key}: ${delErr.message}`);
    }
  }

  return {
    success: errors.length === 0,
    deletedCount,
    totalIdentified: keyList.length,
    errors,
  };
}

