import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

/* =========================================================
   BUSINESS LOGO R2
========================================================= */

const bucketName =
  process.env.R2_BUCKET_NAME;

const accountId =
  process.env.R2_ACCOUNT_ID;

const accessKeyId =
  process.env.R2_ACCESS_KEY_ID;

const secretAccessKey =
  process.env.R2_SECRET_ACCESS_KEY;

const publicBaseUrl =
  process.env.R2_PUBLIC_URL;

if (!bucketName) {
  throw new Error(
    "R2_BUCKET_NAME is not configured."
  );
}

if (!accountId) {
  throw new Error(
    "R2_ACCOUNT_ID is not configured."
  );
}

if (!accessKeyId) {
  throw new Error(
    "R2_ACCESS_KEY_ID is not configured."
  );
}

if (!secretAccessKey) {
  throw new Error(
    "R2_SECRET_ACCESS_KEY is not configured."
  );
}

if (!publicBaseUrl) {
  throw new Error(
    "R2_PUBLIC_URL is not configured."
  );
}

/*
 * IMPORTANT:
 *
 * Do NOT use process.env.R2_ENDPOINT here.
 *
 * Your R2_ENDPOINT currently contains:
 *
 * /brandsync-posts
 *
 * The bucket is already supplied separately through
 * Bucket: brandsync-posts.
 *
 * Therefore the dedicated client must use the
 * account-level endpoint.
 */
const businessR2Endpoint =
  `https://${accountId}.r2.cloudflarestorage.com`;

const businessR2Client =
  new S3Client({
    region: "auto",

    endpoint:
      businessR2Endpoint,

    forcePathStyle: true,

    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

/* =========================================================
   CREATE UNIQUE BUSINESS LOGO KEY
========================================================= */

export function createBusinessLogoKey() {
  const fileName =
    `logo-${crypto.randomUUID()}-${Date.now()}.webp`;

  /*
   * This creates:
   *
   * bucket:
   *   brandsync-posts
   *
   * key:
   *   brandsync-posts/businessLogo/logo-xxx.webp
   *
   * Cloudflare dashboard:
   *
   * brandsync-posts/
   *   brandsync-posts/
   *     businessLogo/
   *       logo-xxx.webp
   */
  return `brandsync-posts/businessLogo/${fileName}`;
}

/* =========================================================
   UPLOAD
========================================================= */

export async function uploadBusinessLogoR2({
  key,
  body,
}) {
  if (!key) {
    throw new Error(
      "Business logo R2 key is required."
    );
  }

  if (!body) {
    throw new Error(
      "Business logo body is required."
    );
  }

  console.log(
    "[BUSINESS R2] Uploading object:",
    {
      bucket: bucketName,
      key,
      endpoint: businessR2Endpoint,
      size:
        Buffer.isBuffer(body)
          ? body.length
          : undefined,
    }
  );

  const result =
    await businessR2Client.send(
      new PutObjectCommand({
        Bucket: bucketName,

        Key: key,

        Body: body,

        ContentType:
          "image/webp",

        CacheControl:
          "public, max-age=31536000, immutable",
      })
    );

  console.log(
    "[BUSINESS R2] Upload successful:",
    {
      bucket: bucketName,
      key,
      etag: result?.ETag,
    }
  );

  return key;
}

/* =========================================================
   DELETE
========================================================= */

export async function deleteBusinessLogoR2(
  key
) {
  if (!key) {
    return;
  }

  console.log(
    "[BUSINESS R2] Deleting object:",
    {
      bucket: bucketName,
      key,
    }
  );

  await businessR2Client.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    })
  );

  console.log(
    "[BUSINESS R2] Delete successful:",
    key
  );
}

/* =========================================================
   PUBLIC URL
========================================================= */

export function getBusinessLogoPublicUrl(
  key
) {
  if (!key) {
    return "";
  }

  const cleanBase =
    publicBaseUrl
      .trim()
      .replace(/\/+$/, "");

  const cleanKey =
    String(key)
      .replace(/^\/+/, "");

  return `${cleanBase}/${cleanKey}`;
}

/* =========================================================
   PUBLIC URL → R2 KEY
========================================================= */

export function getBusinessLogoR2KeyFromUrl(
  logoUrl
) {
  if (
    typeof logoUrl !== "string" ||
    !logoUrl.trim()
  ) {
    return null;
  }

  try {
    const parsed =
      new URL(
        logoUrl.trim()
      );

    const pathname =
      parsed.pathname.replace(
        /^\/+/,
        ""
      );

    const marker =
      "brandsync-posts/businessLogo/";

    const markerIndex =
      pathname.indexOf(marker);

    if (markerIndex === -1) {
      return null;
    }

    return pathname.substring(
      markerIndex
    );
  } catch {
    return null;
  }
}