import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // CMS images (client logos, founder photo) served by Sanity's CDN for this project only.
  images: { qualities: [60, 90], remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/o88u8n5h/**" }] },
  // Dev only: let phones on the LAN / Tailscale load dev JS (production is same-origin and ignores this).
  allowedDevOrigins: ["100.100.1.20", "192.168.1.52"],
  // Production type check skips tests (Hostinger rewrites next.config.ts, which a test imports).
  typescript: { tsconfigPath: "tsconfig.build.json" },
  // workerThreads: Hostinger's build sandbox refuses the localhost sockets Turbopack's child processes use.
  experimental: { globalNotFound: true, turbopackPluginRuntimeStrategy: "workerThreads" },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/sendmail.php", destination: "/contact", permanent: true },
      { source: "/images/:path*", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
