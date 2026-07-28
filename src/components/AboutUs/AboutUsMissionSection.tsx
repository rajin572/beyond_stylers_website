import { AllIcons, AllImages } from "../../../public/assets/AllImages";
import SectionGridCard, { ICardData } from "../shared/SectionGridCard";
import GradientCard from "../shared/GradientCard";
import Container from "../ui/Container";
import Image from "next/image";

const cardsData: ICardData[] = [
    {
        id: 1,
        isFeatured: true,
        isReverse: true,
        subtitle: "OUR MISSION",
        title: "Give the pleasure of",
        titleHighlight: "beautiful to yourself",
        description:
            "Beyond Styles was founded on a simple belief: everyone deserves access to beauty professionals who truly understand their unique needs. That's why we're building a platform that celebrates diversity, embraces inclusivity, and brings expert care together with modern convenience.",
        featuredText: [
            {
                title: "Verified Specialists",
                description: "Every stylist is vetted for quality, professionalism, and expertise.",
                icon: <GradientCard from="#99FDFF77" to="#D1B3FF77" withContainer={false} bgClassName='blur-none' className='p-3 w-fit flex justify-center items-center'>
                    <Image src={AllIcons?.icon1} alt="Icon" width={1000} height={1000} fetchPriority='high' priority={true} className='size-5' />
                </GradientCard>,
            },
            {
                title: "Community First",
                description: "Built to celebrate the artistry of hair styling and connect talent with clients.",
                icon: <GradientCard from="#99FDFF77" to="#D1B3FF77" withContainer={false} bgClassName='blur-none' className='p-3 w-fit flex justify-center items-center'>
                    <Image src={AllIcons?.icon1} alt="Icon" width={1000} height={1000} fetchPriority='high' priority={true} className='size-5' />
                </GradientCard>,
            },
            {
                title: "Transparent Pricing",
                description: "No hidden fees or surprises. See exactly what you'll pay before you book.",
                icon: <GradientCard from="#99FDFF77" to="#D1B3FF77" withContainer={false} bgClassName='blur-none' className='p-3 w-fit flex justify-center items-center'>
                    <Image src={AllIcons?.icon1} alt="Icon" width={1000} height={1000} fetchPriority='high' priority={true} className='size-5' />
                </GradientCard>,
            },
            {
                title: "Seamless Booking",
                description: "Book in seconds with real-time availability and instant confirmation.",
                icon: <GradientCard from="#99FDFF77" to="#D1B3FF77" withContainer={false} bgClassName='blur-none' className='p-3 w-fit flex justify-center items-center'>
                    <Image src={AllIcons?.icon1} alt="Icon" width={1000} height={1000} fetchPriority='high' priority={true} className='size-5' />
                </GradientCard>,
            },
        ],
        buttonText: "Learn our story →",
        url: "/about",
        image: AllImages.model1,
        imageClassName: "sm:object-top lg:object-top",
    },
];

const AboutUsMissionSection = () => {
    return (

        <section className="relative overflow-hidden py-16 lg:py-20">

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

export default AboutUsMissionSection;
