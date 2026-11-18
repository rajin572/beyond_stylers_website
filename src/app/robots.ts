import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { isIndexingAllowed } from "@/helpers/config/envConfig";
import { AI_CRAWLERS, AI_TRAINING_BLOCKED } from "@/config/crawlers";

// Only non-page paths are disallowed. Private pages (auth, bookings, settings, chat…)
// are NOT listed here on purpose: they carry <meta name="robots" content="noindex">,
// which crawlers can only see if they are allowed to fetch the page.
const disallow = ["/api/"];

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  // Testing / preview / dev copy: block everything.
  if (!isIndexingAllowed()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const aiAllowed = AI_CRAWLERS.filter((bot) => !AI_TRAINING_BLOCKED.includes(bot));

  return {
    // A crawler that matches a named group ignores "*", so every group repeats the rules.
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: [...aiAllowed], allow: "/", disallow },
      ...(AI_TRAINING_BLOCKED.length
        ? [{ userAgent: [...AI_TRAINING_BLOCKED], disallow: "/" }]
        : []),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
