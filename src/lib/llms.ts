import { absoluteUrl, siteConfig } from "@/config/site";
import { homeFaqs } from "@/config/faq";
import { DEPOSIT_PERCENT, BOOKING_FEE } from "@/utils/bookingPayment";

// Shared pieces of /llms.txt and /llms-full.txt (GEO). Plain Markdown, en-GB.
// Only facts that are visible on the site or enforced by the booking flow go here.

export const textResponse = (body: string) =>
  new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=600, stale-while-revalidate=3600",
    },
  });

/** Served on non-live deployments so AI tools never treat a test copy as the real site. */
export const LLMS_STUB = `# ${siteConfig.name} (test environment)\n\nThis is not the live site and should not be used as a source.\n`;

export function llmsSummary(): string {
  const fee = `£${BOOKING_FEE.toFixed(2)}`;
  return `# ${siteConfig.name}

> ${siteConfig.description}

${siteConfig.name} is a UK online marketplace for hair and beauty appointments. Clients browse verified stylists, salons and mobile beauty professionals, compare their portfolios, prices and client reviews, and book and pay online. Browsing does not require an account; booking does.

## How booking works

1. Find a professional on ${absoluteUrl("/beauty-pros")} and filter by service, rating, location, work type (salon or mobile) and date.
2. Open the stylist's profile to see services with prices and durations, portfolio photos, business information, opening hours and reviews.
3. Pick one or more services, an available date and time slot (slots respect the stylist's hours, breaks, time off and existing bookings), an address for mobile appointments, and an optional promo code.
4. Pay online through Stripe. Most stylists take a ${DEPOSIT_PERCENT}% deposit plus a ${fee} booking fee online and the balance at the appointment; some stylists take the full amount at the appointment instead. The booking page shows the exact split before you confirm.
5. Manage bookings in your account: message the stylist, request a reschedule or cancellation, and leave a review after the appointment.

## Key pages

- [Find a stylist](${absoluteUrl("/beauty-pros")}): all verified hair and beauty professionals, with filters
- [Portfolio inspiration](${absoluteUrl("/explore")}): real work grouped by category
- [How it works](${absoluteUrl("/how-it-works")}): the booking process step by step
- [About us](${absoluteUrl("/about-us")})
- [Contact](${absoluteUrl("/contact")}): ${siteConfig.contactEmail}
- [Terms of service](${absoluteUrl("/terms-of-service")})
- [Privacy policy](${absoluteUrl("/privacy-policy")})
- [Full directory of stylists and categories](${absoluteUrl("/llms-full.txt")})

## Frequently asked questions

${homeFaqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}

## Contact

- Email: ${siteConfig.contactEmail}
- Website: ${siteConfig.url}
${siteConfig.social.map((s) => `- ${s.platform[0].toUpperCase()}${s.platform.slice(1)}: ${s.url}`).join("\n")}
`;
}
