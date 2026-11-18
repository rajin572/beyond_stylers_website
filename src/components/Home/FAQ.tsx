"use client";
import React from "react";
import Container from "../ui/Container";
import FAQGenerate from "../shared/FAQGenerate";
import SectionHeader from "../ui/SectionHeader";
import { homeFaqs } from "@/config/faq";
// import GradientCard from "../shared/GradientCard";

const FAQ = () => {
  const data = homeFaqs.map((f) => ({ title: f.question, content: f.answer }));

  return (
    // <GradientCard angle={200} from="#99FDFF80" to="#D1B3FF80">
    <section id="faq" className="relative py-16 lg:py-20">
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
    // </GradientCard>
  );
};

export default FAQ;
