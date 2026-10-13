import { AllImages } from "../../../public/assets/AllImages";
import SectionGridCard, { ICardData } from "../shared/SectionGridCard";
import { PiMoonFill } from "react-icons/pi";
import GradientCard from "../shared/GradientCard";
import Container from "../ui/Container";

const cardsData: ICardData[] = [
  {
    id: 1,
    isFeatured: true,
    isReverse: true,
    subtitle: "OUR MISSION",
    title: "Redefining access to",
    titleHighlight: "trusted beauty expertise",
    description:
      "Beyond Styles was founded on a simple belief: everyone deserves access to beauty professionals who truly understand their unique needs. That's why we're building a platform that celebrates diversity, embraces inclusivity, and brings expert care together with modern convenience.",
    featuredText: [
      {
        title: "Celebrating every individual and what makes them unique",
        icon: <PiMoonFill className="text-secondary-color size-6" />,
      },
      {
        title: "Verified professionals you can trust",
        icon: <PiMoonFill className="text-secondary-color size-6" />,
      },
      {
        title: "Community-driven platform catering to your needs",
        icon: <PiMoonFill className="text-secondary-color size-6" />,
      },
    ],
    buttonText: "Learn our story →",
    url: "/about",
    image: AllImages.model1,
    imageClassName: "sm:object-top lg:object-top",
  },
];

const HomeMissionSection = () => {
  return (

    <section className="relative overflow-hidden py-16 lg:py-20">
      <GradientCard bgClassName="absolute top-[40%] -translate-y-1/2  left-1/2 -translate-x-1/2 w-[50%] min-w-[280px] md:min-w-[400px] h-[150px] blur-[60px] md:blur-[200px] rounded-full z-0" from="#99FDFF" to="#D1B3FF" />
      <Container>
        <div className="relative z-10">
          {cardsData.map((cardData) => (
            <SectionGridCard key={cardData.id} id={cardData.id} cardData={cardData} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HomeMissionSection;
