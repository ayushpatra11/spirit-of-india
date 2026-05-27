import { getEnv } from "@/lib/cloudflare";

export type BucketType = "media" | "uploads";

function getBucketKey(bucket: BucketType, key: string) {
  return `${bucket}/${key}`;
}

/**
 * Upload a file to the appropriate R2 bucket.
 */
export async function uploadToR2(
  bucket: BucketType,
  key: string,
  body: ReadableStream | ArrayBuffer | Blob | string,
  options?: { contentType?: string; metadata?: Record<string, string> }
) {
  const env = await getEnv();
  const r2 = bucket === "media" ? env.MEDIA_BUCKET : env.UPLOADS_BUCKET;

  await r2.put(getBucketKey(bucket, key), body, {
    httpMetadata: options?.contentType ? { contentType: options.contentType } : undefined,
    customMetadata: options?.metadata,
  });

  return key;
}

/**
 * Get a file from R2. Returns null if not found.
 */
export async function getFromR2(bucket: BucketType, key: string) {
  const env = await getEnv();
  const r2 = bucket === "media" ? env.MEDIA_BUCKET : env.UPLOADS_BUCKET;
  return r2.get(getBucketKey(bucket, key));
}

/**
 * Delete a file from R2.
 */
export async function deleteFromR2(bucket: BucketType, key: string) {
  const env = await getEnv();
  const r2 = bucket === "media" ? env.MEDIA_BUCKET : env.UPLOADS_BUCKET;
  await r2.delete(getBucketKey(bucket, key));
}

/**
 * Generate a public URL for an R2 object (requires public bucket or custom domain).
 * Update MEDIA_PUBLIC_URL with your R2 public bucket domain.
 */
export function getPublicUrl(key: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_R2_MEDIA_URL ?? "https://media.spiritofindia.co.in";
  return `${baseUrl}/${key}`;
}
