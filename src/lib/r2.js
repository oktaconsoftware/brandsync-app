import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";

import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const bucketName =
  process.env.R2_BUCKET_NAME;

if (!bucketName) {
  throw new Error(
    "R2_BUCKET_NAME is not configured."
  );
}

const r2Endpoint =
  process.env.R2_ENDPOINT;

if (!r2Endpoint) {
  throw new Error(
    "R2_ENDPOINT is not configured."
  );
}

const r2Client = new S3Client({
  region: "auto",
  endpoint: r2Endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId:process.env.R2_ACCESS_KEY_ID,
    secretAccessKey:process.env.R2_SECRET_ACCESS_KEY,
  },
});

export async function uploadToR2({
  key,
  body,
  contentType,
  cacheControl,
}) {
  await r2Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl:
        cacheControl ||
        "public, max-age=31536000",
    })
  );

  return key;
}

export async function getR2Object(key) {
  if (!key) {
    throw new Error(
      "R2 object key is required."
    );
  }

  const result =
    await r2Client.send(
      new GetObjectCommand({
        Bucket: bucketName,
        Key: key,
      })
    );

  if (!result.Body) {
    throw new Error(
      `R2 object has no body: ${key}`
    );
  }

  return Buffer.from(
    await result.Body.transformToByteArray()
  );
}

export async function getR2SignedUrl(
  key,
  expiresIn = 900
) {
  if (!key) {
    throw new Error(
      "R2 object key is required."
    );
  }

  return getSignedUrl(
    r2Client,
    new GetObjectCommand({
      Bucket: bucketName,
      Key: key,
    }),
    {
      expiresIn,
    }
  );
}

export async function deleteFromR2(
  key
) {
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

export async function getRandomBackgroundKey(
  excludeKey = null
) {
  const names = (
    process.env.BRANDPOST_BACKGROUNDS ||
    ""
  )
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const backgrounds = names.map(
    (name) =>
      `backgrounds/${name}`
  );

  if (!backgrounds.length) {
    throw new Error(
      "No BrandSync backgrounds configured."
    );
  }

  let candidates =
    backgrounds.filter(
      (key) => key !== excludeKey
    );

  if (!candidates.length) {
    candidates = backgrounds;
  }

  const index = Math.floor(
    Math.random() *
      candidates.length
  );

  return candidates[index];
}

export function getBackgroundPublicUrl(key) {
  const publicBaseUrl =
    process.env.R2_PUBLIC_URL;

  if (!publicBaseUrl) {
    throw new Error(
      "R2_PUBLIC_URL is not configured."
    );
  }

  const cleanBase =
    publicBaseUrl.replace(/\/+$/, "");

  const cleanKey =
    String(key).replace(/^\/+/, "");

  return `${cleanBase}/${cleanKey}`;
}

export async function getBackgroundBuffer(
  key
) {
  const url =
    getBackgroundPublicUrl(key);

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Background download failed: ${response.status} ${url}`
    );
  }

  return Buffer.from(
    await response.arrayBuffer()
  );
}