import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "@/config/site";
import { isIndexingAllowed } from "@/helpers/config/envConfig";

type JsonLd = Record<string, unknown>;

/** Robots value for public pages: indexable only on the live deployment. */
export const publicRobots = (): Metadata["robots"] =>
  isIndexingAllowed()
    ? {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    }
    : { index: false, follow: false };

/** Plain-text excerpt for meta descriptions: strips HTML, collapses spaces, cuts at a word. */
export function toDescription(text: string | undefined | null, max = 155): string {
  const clean = (text ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 0)) || cut}…`;
}

interface BuildMetadataInput {
  /** Page title; the root template appends "| Beyond Styles". Use `{ absolute }` to skip it. */
  title: string | { absolute: string };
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
  const shareTitle = typeof title === "string" ? title : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: noindex ? { index: false, follow: false } : publicRobots(),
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

/** WebPage with `speakable` — tells voice assistants which blocks answer "what is this site". */
export function webPageJsonLd({
  path,
  name,
  description,
  speakableSelectors,
}: {
  path: string;
  name: string;
  description: string;
  speakableSelectors?: string[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-GB",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    ...(speakableSelectors?.length
      ? {
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: speakableSelectors,
        },
      }
      : {}),
  };
}

/** FAQPage — only for questions and answers that are visible on the same page. */
export function faqJsonLd(items: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** HowTo — for a real step-by-step process shown on the page. */
export function howToJsonLd({
  name,
  description,
  path,
  steps,
}: {
  name: string;
  description: string;
  path: string;
  steps: { name: string; text: string; image?: string }[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    url: absoluteUrl(path),
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
      url: `${absoluteUrl(path)}#step-${i + 1}`,
      ...(step.image ? { image: step.image } : {}),
    })),
  };
}

type ListItemInput = { name: string; path: string; image?: string };

const itemList = (name: string, items: ListItemInput[]): JsonLd => ({
  "@type": "ItemList",
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    url: absoluteUrl(item.path),
    ...(item.image ? { image: item.image } : {}),
  })),
});

/** Standalone ItemList, e.g. featured stylists on the home page. */
export function itemListJsonLd(name: string, items: ListItemInput[]): JsonLd {
  return { "@context": "https://schema.org", ...itemList(name, items) };
}

/**
 * CollectionPage + ItemList for a listing page. The ItemList names the concrete
 * records shown (stylists, categories) so answer engines can cite them directly.
 */
export function collectionPageJsonLd({
  path,
  name,
  description,
  items,
}: {
  path: string;
  name: string;
  description: string;
  items: ListItemInput[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-GB",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: itemList(name, items),
  };
}
