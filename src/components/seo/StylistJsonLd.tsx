import JsonLd from "./JsonLd";
import { getServerUrl } from "@/helpers/config/envConfig";
import { siteConfig, absoluteUrl } from "@/config/site";
import { IStylist } from "@/types";

// Structured data for a stylist detail page: a BeautySalon LocalBusiness
// (with rating + geo when available) plus the breadcrumb trail.
const StylistJsonLd = ({ stylist, id }: { stylist: IStylist; id: string }) => {
  const pageUrl = absoluteUrl(`/explore/${id}`);
  const image = stylist?.coverPhoto
    ? `${getServerUrl()}${stylist.coverPhoto}`
    : absoluteUrl(siteConfig.ogImage);
  const coords = stylist?.location?.location?.coordinates;

  const business: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": pageUrl,
    name: stylist?.businessName || "Stylist",
    url: pageUrl,
    image,
    ...(stylist?.location?.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: stylist.location.address,
            addressCountry: "GB",
          },
        }
      : {}),
    ...(Array.isArray(coords) && coords.length === 2
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: coords[1],
            longitude: coords[0],
          },
        }
      : {}),
    ...(stylist?.totalReview && stylist.totalReview > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(stylist.averageRating ?? 0).toFixed(1),
            reviewCount: stylist.totalReview,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Explore",
        item: absoluteUrl("/explore"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: stylist?.businessName || "Stylist",
        item: pageUrl,
      },
    ],
  };

  return <JsonLd data={[business, breadcrumb]} />;
};

export default StylistJsonLd;
