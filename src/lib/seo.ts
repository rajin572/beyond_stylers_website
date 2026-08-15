import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "@/config/site";

type JsonLd = Record<string, unknown>;

interface BuildMetadataInput {
  title: string;
  description?: string;
  /** Path relative to the site root, e.g. "/beauty-pros". */
  path: string;
  /** Absolute or root-relative image to override the default OG image. */
  image?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
}

/**
 * Build a per-page Metadata object with a canonical URL plus Open Graph and
 * Twitter cards derived from the same title/description. When `image` is
 * omitted the app/opengraph-image.png file convention supplies the OG image,
 * so we intentionally don't set `images` here (avoids duplicates).
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path,
  image,
  type = "website",
  noindex = false,
}: BuildMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

/* ------------------------------------------------------------------ */
/*  JSON-LD structured data builders                                   */
/* ------------------------------------------------------------------ */

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/**
 * Site-wide graph: the platform Organization + WebSite (with search box).
 * Beyond Styles is a marketplace, so there is NO site-level LocalBusiness —
 * each stylist page carries its own LocalBusiness (see StylistJsonLd).
 */
export function siteJsonLd(): JsonLd {
  const organization: JsonLd = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.contactEmail,
    description: siteConfig.description,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/assets/logo/logo.png"),
    },
    ...(siteConfig.social.length
      ? { sameAs: siteConfig.social.map((s) => s.url) }
      : {}),
  };

  const website: JsonLd = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/beauty-pros?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };
}

/** BreadcrumbList for nested pages. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
