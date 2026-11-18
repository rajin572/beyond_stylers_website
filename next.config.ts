import type { NextConfig } from "next";
import { HTML_LIMITED_BOT_UA_RE } from "next/dist/shared/lib/router/utils/html-bots";
import { AI_CRAWLERS } from "./src/config/crawlers";

// Same switch as helpers/config/envConfig.ts#isIndexingAllowed (only "true" on the live site).
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  // Next streams metadata into <body> for normal browsers; these crawlers get it
  // blocking in <head>. Googlebot and AI crawlers are added to Next's default list.
  htmlLimitedBots: new RegExp(
    [HTML_LIMITED_BOT_UA_RE.source, "Googlebot", ...AI_CRAWLERS].join("|"),
    "i"
  ),
  // Non-live deployments (testing, preview, LAN dev): noindex on EVERY response,
  // including images and API routes that have no <meta robots>.
  async headers() {
    if (allowIndexing) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Hostnames only — no scheme or port. Entries like "http://10.10.28.44:3000" never
  // match, so the dev server returns 403 for JS/HMR requests made from that address
  // (e.g. opening the site from a phone on the LAN) and the page renders without JS.
  allowedDevOrigins: ["localhost", "10.10.28.44", "10.10.*.*", "192.168.*.*"],
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "**", // Matches all domains using HTTP
      },
      {
        protocol: "https",
        hostname: "**", // Matches all domains using HTTPS
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "200mb",
    },
    proxyClientMaxBodySize: "500mb",
    // Tree-shake heavy barrel imports so only the icons/components actually used
    // are bundled — directly cuts the "unused JavaScript" Lighthouse flags.
    optimizePackageImports: [
      "react-icons",
      "antd",
      "@ant-design/icons",
      "lucide-react",
    ],
  },
};

export default nextConfig;
