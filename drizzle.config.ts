import type { Config } from "drizzle-kit";

export default {
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle/migrations",
  dialect: "sqlite",
  // For local dev with Wrangler's local D1 emulation:
  dbCredentials: {
    url: ".wrangler/state/v3/d1/miniflare-D1DatabaseObject/spirit-of-india-db.sqlite",
  },
} satisfies Config;
