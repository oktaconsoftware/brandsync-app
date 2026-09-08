import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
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
