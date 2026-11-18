// Home page FAQ. Single source for the visible accordion (components/Home/FAQ.tsx),
// the FAQPage JSON-LD on the home page, and /llms.txt — edit here and all three stay in sync.
export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "Simply browse our stylists, select your preferred service, choose an available time slot, and confirm your booking. You'll receive instant confirmation via email and SMS.",
  },
  {
    question: "How are stylists verified?",
    answer:
      "Every stylist on Beyond Styles goes through a thorough vetting process including portfolio review, identity verification, and client reference checks before being listed on our platform.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "You can cancel or reschedule your appointment up to 24 hours before your booking at no charge. Cancellations within 24 hours may incur a small fee depending on the stylist's policy.",
  },
  {
    question: "How do I pay for services?",
    answer:
      "All payments are processed securely through the platform. You can pay using major credit/debit cards or supported digital wallets. Payment is held by the platform and released to the stylist after service completion.",
  },
  {
    question: "What happens if I'm not satisfied with my service?",
    answer:
      "Your satisfaction is our priority. If you're unhappy with the result, contact our support team within 48 hours of your appointment. We'll work with you and the stylist to find a fair resolution.",
  },
];
