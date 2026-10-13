import React from "react";
import GradientCard from "../shared/GradientCard";
import SectionHeader from "../ui/SectionHeader";
import PartnersCard from "../ui/Cards/PartnersCard";
import Container from "../ui/Container";
import { getServerUrl } from "@/helpers/config/envConfig";
import { AllImages } from "../../../public/assets/AllImages";
import { ITopRatedStylist } from "@/types";

interface Props {
    stylists: ITopRatedStylist[];
}

const TrustedPartners = ({ stylists }: Props) => {
    return (
        <section className="relative overflow-x-clip py-16 lg:py-20">
            <Container className="relative z-10">
                <SectionHeader
                    subTitle="TRUSTED PARTNERS"
                    title="Discover top stylists and"
                    highlight="beauty experts"
                    description="Verified stylists, ready to bring your vision to life"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10 justify-items-center">
                    {stylists?.map((stylist) => (
                        <PartnersCard
                            key={stylist?._id}
                            partner={{
                                id: stylist?._id,
                                image: stylist?.coverPhoto
                                    ? `${getServerUrl()}${stylist.coverPhoto}`
                                    : String(AllImages.dummyCover),
                                name: stylist?.businessName ?? "",
                                rating: stylist?.averageRating ?? 0,
                                totalReviews: stylist?.totalReviews ?? 0,
                            }}
                        />
                    ))}
                </div>
            </Container>
            <GradientCard bgClassName="absolute left-0 top-[30%] -translate-y-1/2 w-[50%] min-w-[280px] md:min-w-[400px] h-[150px] rounded-full z-0 blur-[60px] md:blur-[200px] border" from="#99FDFF" to="#D1B3FF" />
            <GradientCard bgClassName="absolute right-0 top-[70%] -translate-y-1/2 w-[50%] min-w-[280px] md:min-w-[400px] h-[150px] rounded-full z-0 blur-[60px] md:blur-[200px] border" from="#99FDFF" to="#D1B3FF" />
        </section>
    );
};

export default TrustedPartners;
