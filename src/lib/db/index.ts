import { drizzle } from "drizzle-orm/d1";
import { getEnv } from "@/lib/cloudflare";
import * as schema from "./schema";

export type Database = ReturnType<typeof drizzle>;

/**
 * Returns a Drizzle ORM client connected to the Cloudflare D1 binding.
 * Must be called from a Server Component / Route Handler / Server Action.
 *
 * @example
 * ```ts
 * const db = await getDb();
 * const tours = await db.select().from(schema.tours);
 * ```
 */
export async function getDb() {
  const env = await getEnv();
  return drizzle(env.DB, { schema });
}

export { schema };
