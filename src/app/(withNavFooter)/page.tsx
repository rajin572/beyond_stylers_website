import Banner from "@/components/Home/Banner";
import HomeMissionSection from "@/components/Home/HomeMissionSection";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import TrustedPartners from "@/components/Home/TrustedPartners";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import FAQ from "@/components/Home/FAQ";
import StyleGallery from "@/components/Home/StyleGallery";
import DownloadAppSection from "@/components/shared/DownloadAppSection";


const HomePage = async () => {
  return (
    <main className="">
      <Banner />
      <HomeMissionSection />
      <WhyChooseUs />
      <TrustedPartners />
      <TestimonialCarousel />
      <FAQ />
      <StyleGallery />
      <DownloadAppSection />
    </main>
  );
};

export default HomePage;
