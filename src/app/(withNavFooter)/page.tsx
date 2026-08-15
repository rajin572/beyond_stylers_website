import Banner from "@/components/Home/Banner";
import HomeMissionSection from "@/components/Home/HomeMissionSection";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import TrustedPartners from "@/components/Home/TrustedPartners";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import FAQ from "@/components/Home/FAQ";
import { getTopRatedStylists } from "@/service/StylistService/StylistServiceApi";
import { ITopRatedStylist } from "@/types";

const HomePage = async () => {
  const [topRatedRes] = await Promise.all([
    getTopRatedStylists(),
    // getTopLikedPortfolio(),
  ]);
  console.log(topRatedRes)
  const topRatedStylists: ITopRatedStylist[] = topRatedRes?.data ?? [];
  // const galleryItems: ITopLikedPortfolioItem[] = galleryRes?.data ?? [];

  return (
    <main>
      <Banner />
      <HomeMissionSection />
      <WhyChooseUs />
      <TrustedPartners stylists={topRatedStylists} />
      <TestimonialCarousel />
      <FAQ />
      {/* <StyleGallery items={galleryItems} /> */}
      {/* <DownloadAppSection /> */}
    </main>
  );
};

export default HomePage;
