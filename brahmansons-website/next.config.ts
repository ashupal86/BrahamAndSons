import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Dev only: let phones on the LAN / Tailscale load dev JS (production is same-origin and ignores this).
  allowedDevOrigins: ["100.100.1.20", "192.168.1.52"],
  experimental: { globalNotFound: true },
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
