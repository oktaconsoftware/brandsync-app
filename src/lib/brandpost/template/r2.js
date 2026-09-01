import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

function requiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

const bucket = requiredEnv("R2_BUCKET_NAME");

let endpoint = requiredEnv("R2_ENDPOINT").trim().replace(/\/+$/, "");

/*
  Cloudflare's normal S3 endpoint is:

  https://ACCOUNT_ID.r2.cloudflarestorage.com

  You currently have the bucket name at the end of R2_ENDPOINT.
  This removes it automatically so both formats work.
*/
const bucketSuffix = `/${bucket}`;

if (endpoint.endsWith(bucketSuffix)) {
  endpoint = endpoint.slice(0, -bucketSuffix.length);
}

export const r2Client = new S3Client({
  region: "auto",

  endpoint,

  credentials: {
    accessKeyId: requiredEnv("R2_ACCESS_KEY_ID"),
    secretAccessKey: requiredEnv("R2_SECRET_ACCESS_KEY"),
  },
});

export function getR2Bucket() {
  return bucket;
}

export function buildR2PublicUrl(key) {
  const base = requiredEnv("R2_PUBLIC_URL").replace(/\/+$/, "");

  const cleanKey = String(key)
    .split("/")
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join("/");

  return `${base}/${cleanKey}`;
}

export async function uploadToR2({
  key,
  body,
  contentType,
  cacheControl = "public, max-age=31536000, immutable",
}) {
  await r2Client.send(
    new PutObjectCommand({
      Bucket: getR2Bucket(),
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: cacheControl,
    })
  );

  return {
    key,
    publicUrl: buildR2PublicUrl(key),
  };
}

export async function deleteFromR2(key) {
  if (!key) return;

  await r2Client.send(
    new DeleteObjectCommand({
      Bucket: getR2Bucket(),
      Key: key,
    })
  );
}