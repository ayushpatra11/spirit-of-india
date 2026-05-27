import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { CloudflareEnv } from "@/types/cloudflare";

/**
 * Returns the Cloudflare environment bindings inside a Next.js
 * Server Component, Route Handler, or Server Action.
 *
 * @example
 * ```ts
 * const { env } = await getCloudflare();
 * const result = await env.DB.prepare("SELECT 1").first();
 * ```
 */
export async function getCloudflare() {
  const ctx = await getCloudflareContext<CloudflareEnv>();
  return ctx;
}

/**
 * Convenience: returns just the env bindings.
 */
export async function getEnv(): Promise<CloudflareEnv> {
  const { env } = await getCloudflare();
  return env;
}
