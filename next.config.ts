import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["http://localhost:3000", "http://10.10.28.44:3000"],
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
