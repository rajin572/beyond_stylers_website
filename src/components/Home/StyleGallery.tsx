import React from "react";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import GradientCard from "../shared/GradientCard";
import Image from "next/image";
import { getServerUrl } from "@/helpers/config/envConfig";
import { ITopLikedPortfolioItem } from "@/types";

interface Props {
    items: ITopLikedPortfolioItem[];
}

const StyleGallery = ({ items }: Props) => {
    return (
        <section className="relative py-16 lg:py-20">
            <Container className="relative z-10">
                <SectionHeader
                    subTitle="Style Gallery"
                    title="Redefine Your"
                    highlight="Beauty"
                />

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10 justify-items-center">
                    {items?.map((item) => (
                        <Image
                            key={item?._id}
                            src={`${getServerUrl()}${item?.image}`}
                            alt="Gallery"
                            width={1000}
                            height={1000}
                            fetchPriority="high"
                            priority={true}
                            className="w-full h-full aspect-square object-cover"
                        />
                    ))}
                </div>
            </Container>
            <GradientCard bgClassName="absolute right-0 top-[30%] -translate-y-1/2 w-[50%] min-w-[400px] h-[150px] rounded-full z-0 blur-[200px] border" from="#D1B3FF" to="#D1B3FF" />
        </section>
    );
};

export default StyleGallery;
