import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

const bucketName = process.env.R2_BUCKET_NAME;
const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const publicBaseUrl = process.env.R2_PUBLIC_URL;

if (!bucketName) {
  throw new Error("R2_BUCKET_NAME is not configured.");
}

if (!accountId) {
  throw new Error("R2_ACCOUNT_ID is not configured.");
}

if (!accessKeyId) {
  throw new Error("R2_ACCESS_KEY_ID is not configured.");
}

if (!secretAccessKey) {
  throw new Error("R2_SECRET_ACCESS_KEY is not configured.");
}

if (!publicBaseUrl) {
  throw new Error("R2_PUBLIC_URL is not configured.");
}

const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  forcePathStyle: true,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

export function createMarketingProfileKey(extension = "webp") {
  const safeExtension =
    extension === "jpg" ||
    extension === "png" ||
    extension === "webp"
      ? extension
      : "webp";

  return `brandsync-posts/marketingProfile/marketer-${crypto.randomUUID()}-${Date.now()}.${safeExtension}`;
}

export async function uploadMarketingProfileR2({
  key,
  body,
  contentType,
}) {
  if (!key) {
    throw new Error("Marketing profile R2 key is required.");
  }

  if (!body) {
    throw new Error("Marketing profile image body is required.");
  }

  await r2Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl:
        "public, max-age=31536000, immutable",
    })
  );

  return key;
}

export async function deleteMarketingProfileR2(key) {
  if (!key) {
    return;
  }

  await r2Client.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    })
  );
}

export function getMarketingProfilePublicUrl(key) {
  if (!key) {
    return "";
  }

  const cleanBase = publicBaseUrl
    .trim()
    .replace(/\/+$/, "");

  const cleanKey = String(key).replace(/^\/+/, "");

  return `${cleanBase}/${cleanKey}`;
}

export function getMarketingProfileR2KeyFromUrl(
  imageUrl
) {
  if (
    typeof imageUrl !== "string" ||
    !imageUrl.trim()
  ) {
    return null;
  }

  try {
    const parsed = new URL(imageUrl.trim());

    const pathname = parsed.pathname.replace(
      /^\/+/,
      ""
    );

    const marker =
      "brandsync-posts/marketingProfile/";

    const markerIndex =
      pathname.indexOf(marker);

    if (markerIndex === -1) {
      return null;
    }

    return pathname.substring(markerIndex);
  } catch {
    return null;
  }
}