import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Initialize Cloudflare bindings in local dev (noop in production)
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  // Output as standalone for Cloudflare Workers
  // (OpenNext handles the actual bundling)

  images: {
    // Allow Cloudflare R2 public bucket domain once configured
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-*.r2.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "media.spiritofindia.co.in",
        pathname: "/**",
      },
    ],
  },

  experimental: {
    // Typed routes for compile-time link safety
    typedRoutes: true,
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },

  // Redirect www → apex
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.spiritofindia.co.in" }],
        destination: "https://spiritofindia.co.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
