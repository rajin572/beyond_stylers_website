import React from "react";
import AnimatedUnderline from "./Animation/AnimatedUnderline";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  className?: string;
  icon?: React.ReactNode;
  subTitle?: string;
  title?: string;
  highlight?: string;
  description?: string;
}
const SectionHeader: React.FC<SectionHeaderProps> = ({
  className = "",
  subTitle,
  icon,
  title,
  highlight,
  description,
}) => {
  return (
    <div
      className={cn(
        "flex flex-col justify-center items-center text-center mb-5 sm:mb-7 lg:mb-10",
        className
      )}
    >
      {subTitle &&

        icon ?
        <div className="px-5 py-2 flex items-center gap-2 rounded-full bg-[#E8EFFC] border border-[#0000001A] mb-5">
          {icon}
          <h2 className="text-sm sm:text-base lg:text-lg text-secondary-color uppercase">
            {subTitle}
          </h2>
        </div>
        :
        <h2 className="text-sm sm:text-base lg:text-lg text-secondary-color mb-5 uppercase">
          {subTitle}
        </h2>
      }
      {title && (
        <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl text-base-color font-bold mb-2.5 font-cagliari">
          {title}
        </h1>
      )}
      {highlight && (
        <div className="mb-5">
          {" "}
          <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl text-secondary-color font-bold mb-2 font-cagliari">
            {highlight}
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
      )}
      {description && (
        <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-base-color w-full sm:w-[90%] lg:w-[80%] xl:w-[65%] mx-auto font-medium">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
