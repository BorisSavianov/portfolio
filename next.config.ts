import type { NextConfig } from "next";

const pages = "about|cv|cv/boris-savyanov\\.pdf|work/[^/]+";

const config: NextConfig = {
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  // The root layout sits under a dynamic segment, so unmatched addresses need their own document.
  experimental: { globalNotFound: true },
  // English pages are served without a prefix: /about is /en/about inside the app.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/en" }, { source: `/:path(${pages})`, destination: "/en/:path" }], afterFiles: [], fallback: [] };
  },
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }, { source: "/en/:path((?!.*opengraph-image).*)", destination: "/:path", permanent: true }];
  },
};
export default config;
