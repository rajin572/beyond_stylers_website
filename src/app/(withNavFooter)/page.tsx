import Banner from "@/components/Home/Banner";
import HomeMissionSection from "@/components/Home/HomeMissionSection";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import TrustedPartners from "@/components/Home/TrustedPartners";
import FAQ from "@/components/Home/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { getTopRatedStylists } from "@/service/StylistService/StylistServiceApi";
import { ITopRatedStylist } from "@/types";
import { siteConfig } from "@/config/site";
import { homeFaqs } from "@/config/faq";
import { buildMetadata, faqJsonLd, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { stylistPath } from "@/lib/seoData";
import { getServerUrl } from "@/helpers/config/envConfig";

const title = `${siteConfig.name} | Book Hair & Beauty Stylists in the UK`;

export const metadata = buildMetadata({
  title: { absolute: title },
  description: siteConfig.description,
  path: "/",
});

const HomePage = async () => {
  const [topRatedRes] = await Promise.all([
    getTopRatedStylists(),
    // getTopLikedPortfolio(),
  ]);
  const topRatedStylists: ITopRatedStylist[] = topRatedRes?.data ?? [];
  // const galleryItems: ITopLikedPortfolioItem[] = galleryRes?.data ?? [];

  const featured = topRatedStylists.filter((s) => s?.businessName);

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/",
            name: title,
            description: siteConfig.description,
            speakableSelectors: ["h1", "#faq"],
          }),
          faqJsonLd(homeFaqs),
          ...(featured.length
            ? [
              itemListJsonLd(
                "Top-rated stylists on Beyond Styles",
                featured.map((s) => ({
                  name: s.businessName,
                  path: stylistPath(s.businessName),
                  ...(s.coverPhoto ? { image: `${getServerUrl()}${s.coverPhoto}` } : {}),
                }))
              ),
            ]
            : []),
        ]}
      />
      <Banner />
      <HomeMissionSection />
      <WhyChooseUs />
      <TrustedPartners stylists={topRatedStylists} />
      <FAQ />
      {/* <StyleGallery items={galleryItems} /> */}
      {/* <DownloadAppSection /> */}
    </main>
  );
};

export default HomePage;
