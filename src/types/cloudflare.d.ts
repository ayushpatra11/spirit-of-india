import type { D1Database, R2Bucket, KVNamespace } from "@cloudflare/workers-types";

/**
 * Cloudflare Worker environment bindings.
 * Keep in sync with wrangler.toml bindings.
 */
export interface CloudflareEnv {
  // D1 — SQLite database
  DB: D1Database;

  // R2 — Object storage
  MEDIA_BUCKET: R2Bucket;
  UPLOADS_BUCKET: R2Bucket;

  // KV — Key-value store
  CACHE_KV: KVNamespace;

  // Environment variables
  NEXT_PUBLIC_SITE_URL: string;
  NEXT_PUBLIC_SITE_NAME: string;
  ENVIRONMENT: "production" | "preview" | "development";

  // Secrets (available at runtime, not in types)
  STRIPE_SECRET_KEY: string;
  STRIPE_WEBHOOK_SECRET: string;
  NEXTAUTH_SECRET: string;
}

// Augment Next.js's RequestContext to include CF env
declare module "next/dist/server/app-render/app-render" {
  interface RequestContext {
    cloudflare?: {
      env: CloudflareEnv;
    };
  }
}
