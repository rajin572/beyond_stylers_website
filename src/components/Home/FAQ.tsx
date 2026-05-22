"use client";
import React from "react";
import Container from "../ui/Container";
import FAQGenerate from "../shared/FAQGenerate";
import SectionHeader from "../ui/SectionHeader";
import GradientCard from "../shared/GradientCard";

const FAQ = () => {
  const data = [
    {
      title: "How do I book an appointment?",
      content:
        "Simply browse our stylists, select your preferred service, choose an available time slot, and confirm your booking. You'll receive instant confirmation via email and SMS.",
    },
    {
      title: "How are stylists verified?",
      content:
        "Every stylist on Beyond Styles goes through a thorough vetting process including portfolio review, identity verification, and client reference checks before being listed on our platform.",
    },
    {
      title: "What is the cancellation policy?",
      content:
        "You can cancel or reschedule your appointment up to 24 hours before your booking at no charge. Cancellations within 24 hours may incur a small fee depending on the stylist's policy.",
    },
    {
      title: "How do I pay for services?",
      content:
        "All payments are processed securely through the platform. You can pay using major credit/debit cards or supported digital wallets. Payment is held by the platform and released to the stylist after service completion.",
    },
    {
      title: "What happens if I'm not satisfied with my service?",
      content:
        "Your satisfaction is our priority. If you're unhappy with the result, contact our support team within 48 hours of your appointment. We'll work with you and the stylist to find a fair resolution.",
    },
  ];

  return (
    <GradientCard angle={200} from="#99FDFF80" to="#D1B3FF80">
      <section className="relative py-16 lg:py-20">
        <Container>
          <SectionHeader
            subTitle="FAQs"
            title="Frequently Asked"
            highlight="Questions"
            description={`We've built a platform that puts your beauty journey first, with features designed to make finding and booking your perfect stylist effortless.`}
          />

          <div className="max-w-7xl mx-auto mt-10">
            <FAQGenerate accordionsData={data} />
          </div>
        </Container>
      </section>
    </GradientCard>
  );
};

export default FAQ;
