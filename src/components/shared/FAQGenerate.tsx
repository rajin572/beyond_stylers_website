"use client";
import React, { useState } from "react";
import Accordion from "../ui/Accordion";

interface FAQItem {
  title: React.ReactNode;
  content: React.ReactNode;
}

interface FAQGenerateProps {
  accordionsData: FAQItem[];
  variant?: "faq" | "card";
  multipleOpen?: boolean;
  className?: string;
}

const FAQGenerate = ({
  accordionsData,
  variant = "faq",
  multipleOpen = false,
  className,
}: FAQGenerateProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const handleToggle = (index: number) => {
    if (multipleOpen) {
      setOpenIndices((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setActiveIndex((prev) => (prev === index ? null : index));
    }
  };

  const isOpen = (index: number) =>
    multipleOpen ? openIndices.includes(index) : activeIndex === index;

  return (
    <div className={className}>
      {accordionsData.map((item, index) => (
        <Accordion
          key={index}
          index={index}
          title={item.title}
          content={item.content}
          variant={variant}
          isOpen={isOpen(index)}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
};

export default FAQGenerate;
