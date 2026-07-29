import { getSiteUrl } from "@/helpers/config/envConfig";

// Single source of truth for site-wide SEO copy and identity.
export const siteConfig = {
  name: "Beyond Styles",
  shortName: "Beyond Styles",
  url: getSiteUrl(),
  // Primary marketing description used as the default meta description.
  description:
    "Beyond Styles connects you with verified hair and beauty professionals across the UK. Explore stylist portfolios, read genuine reviews, and book your appointment online in minutes.",
  // Shorter description for cards/OG where space is tight.
  tagline: "Discover and book top hair & beauty stylists near you.",
  keywords: [
    "Beyond Styles",
    "hair stylist",
    "beauty salon",
    "book stylist",
    "hairdresser near me",
    "beauty professionals",
    "salon booking",
    "makeup artist",
    "UK stylists",
    "beauty appointments",
  ],
  locale: "en_GB",
  themeColor: "#8b48fb",
  ogImage: "/opengraph-image.png",
  twitter: "@beyondstyles",
  contactEmail: "hello@beyondstyles.co.uk",
  // Public social profiles — single source of truth for the footer, contact
  // page, and `sameAs` in Organization structured data.
  social: [
    {
      platform: "facebook",
      url: "https://www.facebook.com/share/1GsiS687H6/?mibextid=wwXIfr",
    },
    { platform: "instagram", url: "https://www.instagram.com/beyondstylesuk" },
    { platform: "tiktok", url: "https://www.tiktok.com/@beyond.styles" },
  ],
} as const;

// Build an absolute URL for a given path (canonical, sitemap, JSON-LD).
export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
