import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Private / authenticated / utility routes that must not be indexed.
const disallow = [
  "/conversation",
  "/bookings",
  "/saved-stylists",
  "/settings",
  "/notifications",
  "/sign-in",
  "/join",
  "/forgot-password",
  "/api/",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow,
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
