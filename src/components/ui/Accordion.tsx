// Accordion.jsx
"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { GoPlus } from "react-icons/go";
import { HiMinus } from "react-icons/hi";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

interface AccordionProps {
  title: React.ReactNode;
  index: number;
  content: React.ReactNode;
  className?: string;
  isOpen?: boolean;
  onToggle?: () => void;
  variant?: "faq" | "card";
}

const Accordion: React.FC<AccordionProps> = ({
  title,
  content,
  className,
  isOpen,
  onToggle,
  variant = "faq",
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    contentRef.current.style.height = isOpen
      ? `${contentRef.current.scrollHeight}px`
      : "0px";
  }, [isOpen, content]);

  if (variant === "card") {
    return (
      <div className={cn("border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm", className)}>
        <button
          className="w-full flex items-center justify-between px-5 py-4 cursor-pointer"
          onClick={onToggle}
        >
          <span className="font-bold text-base-color text-lg">{title}</span>
          {isOpen
            ? <FiChevronUp className="text-base-color shrink-0" size={20} />
            : <FiChevronDown className="text-base-color shrink-0" size={20} />
          }
        </button>
        <div
          ref={contentRef}
          style={{ height: "0px", overflow: "hidden", transition: "height 0.35s ease" }}
        >
          {content}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative border-b border-[#00000012] last:border-b-0",
        isOpen && "bg-gradient-to-r from-[#D1B3FF33] via-[#99FDFF00] to-[#99FDFF33] rounded-2xl px-2 border-b border-[#00000000]",
        className
      )}
    >
      <button
        className="w-full flex justify-between items-center gap-5 py-5 px-2 text-left cursor-pointer"
        onClick={onToggle}
      >
        <h3 className="text-base-color text-base md:text-lg font-semibold leading-snug">
          {title}
        </h3>
        <span className="shrink-0 w-7 h-7 rounded-full border border-secondary-color flex items-center justify-center transition-transform duration-300">
          {isOpen
            ? <HiMinus className="text-secondary-color text-sm" />
            : <GoPlus className="text-secondary-color text-sm" />
          }
        </span>
      </button>

      <div
        ref={contentRef}
        style={{ height: "0px", overflow: "hidden", transition: "height 0.4s ease" }}
      >
        <p className="px-2 pb-5 text-sm md:text-base text-highlight leading-relaxed">
          {content}
        </p>
      </div>
    </div>
  );
};

export default Accordion;
