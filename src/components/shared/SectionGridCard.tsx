import Image, { StaticImageData } from "next/image";
import React from "react";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { RiBox2Line } from "react-icons/ri";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import { cn } from "@/lib/utils";

interface IFeaturedItem {
  icon?: React.ReactNode;
  title: string;
  description?: string;
}

export interface ICardData {
  id: number;
  isFeatured: boolean;
  isReverse: boolean;
  subtitle?: string;
  title: string;
  titleHighlight?: string;
  description: string;
  featuredWithDescription?: IFeaturedItem[];
  featuredText?: IFeaturedItem[];
  subDescription?: string;
  buttonText?: string;
  url?: string;
  image: string | StaticImageData;
  imageClassName?: string;
}

const SectionGridCard = ({ id, cardData }: { id: number; cardData: ICardData }) => {
  return (
    <section key={id} className="bg-transparent!">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Side - Text */}
          <div
            className={`${cardData.isReverse ? "order-2 lg:order-2" : "order-2 lg:order-1"
              }`}
          >
            {
              cardData.subtitle && <p className="text-secondary-color font-medium text-sm md:text-base lg:text-lg uppercase tracking-wider mb-3">
                {cardData.subtitle}
              </p>
            }
            <div className="mb-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-base-color font-extrabold font-cagliari leading-tight ">
                {cardData.title}
              </h2>
              {cardData.titleHighlight && (
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-secondary-color font-extrabold font-cagliari leading-tight">
                  {cardData.titleHighlight}
                </h2>
              )}
            </div>

            <p className="text-sm sm:text-base lg:text-lg  text-[#5E6062] leading-relaxed mb-6">
              {cardData.description}
            </p>
            {cardData.isFeatured ? (
              cardData?.featuredWithDescription ? (
                <div className="space-y-6">
                  {cardData?.featuredWithDescription?.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-[#DCFCE7] p-2 rounded-xl mt-1">
                        {feature?.icon ? feature.icon : <IoCheckmarkCircleOutline className="text-success size-6" />}
                      </div>
                      <div>
                        <p className="font-semibold text-base-color text-sm sm:text-base lg:text-lg mb-1">
                          {feature.title}
                        </p>
                        <p className=" text-[#505050] text-xs sm:text-sm lg:text-base mb-2">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="list-none mt-6 space-y-4">
                  {cardData?.featuredText?.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="shrink-0 mt-0.5">
                        {feature?.icon ? feature.icon : <RiBox2Line className="text-secondary-color size-5 mt-1" />}
                      </div>
                      <div>
                        <p className="font-semibold text-base-color text-sm sm:text-base lg:text-lg leading-tight">
                          {feature.title}
                        </p>
                        {feature.description && (
                          <p className="text-[#505050] text-xs sm:text-sm lg:text-base mt-0.5">
                            {feature.description}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )
            ) : null}
            {cardData?.subDescription && (
              <p className="text-sm sm:text-base lg:text-lg  text-base-color leading-relaxed mb-10">
                {cardData?.subDescription}
              </p>
            )}

            {cardData?.buttonText && (
              <ReuseButton
                url={cardData?.url}
                variant="secondary"
                className="mt-8 w-fit cursor-pointer"
              >
                {cardData?.buttonText}
              </ReuseButton>
            )}
          </div>

          {/* Right Side - Image */}
          <div
            className={`${cardData.isReverse ? "order-1 lg:order-1" : "order-1 lg:order-2"
              }`}
          >
            <Image
              src={cardData.image}
              alt="about-us"
              width={1000}
              height={1000}
              fetchPriority='high'
              priority={true}
              className={`rounded-2xl w-full aspect-square  object-cover sm:object-top lg:object-center ${cn(cardData.imageClassName || "")}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionGridCard;
