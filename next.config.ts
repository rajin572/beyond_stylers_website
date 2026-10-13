import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
    middlewareClientMaxBodySize: "500mb",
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
