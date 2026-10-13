import Container from "../ui/Container";
import GradientCard, { MOBILE_SOFT_EDGE } from "../shared/GradientCard";
import React from "react";

interface SectionBannerProps {
  title: string;
  highlight?: string;
  description?: string;
  wrapTitles?: boolean
}

const SectionBanner: React.FC<SectionBannerProps> = ({
  title,
  highlight,
  description,
  wrapTitles = false
}) => {
  return (
    <section className="relative overflow-x-clip">
      {/* Top padding keeps the title clear of the fixed navbar on short phone screens. */}
      <div className="min-h-[50vh] flex items-center justify-center select-none pt-20 pb-10 sm:pt-0 sm:pb-0">
        <GradientCard
          from="#99FDFF80"
          to="#D1B3FF80"
          type="linear"
          angle={135}
          bgClassName={`absolute inset-0 w-full h-full rounded-none md:blur-[200px] ${MOBILE_SOFT_EDGE}`}
        />

        <Container className="relative z-10 w-full h-full flex flex-col justify-center space-y-3.5 lg:space-y-5 items-center">
          <div className={`xl:text-6xl lg:text-5xl sm:text-4xl text-3xl font-extrabold text-start font-cagliari flex items-center gap-2 sm:gap-3.5 lg:gap-5 ${wrapTitles ? "md:flex-row flex-col" : "flex-col"}`}>

            <h1 className="text-base-color">
              {title}
            </h1>
            <span className="text-secondary-color">
              {highlight}
            </span>

          </div>
          <p className="text-sm sm:text-base lg:text-lg xl:text-2xl text-base-color font-medium text-center">{description}</p>

        </Container>

      </div>
    </section>
  );
};

export default SectionBanner;
