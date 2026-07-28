import Image from 'next/image';
import { AllIcons, AllImages } from '../../../public/assets/AllImages';
import Container from '../ui/Container';
import SectionBanner from '../ui/SectionBanner';
import GradientCard from '../shared/GradientCard';

const steps = [
    {
        id: '01',
        title: 'Browse without signing in',
        description: 'Explore pros, photos, prices, and reviews first. No account needed to discover your perfect stylist.',
        image: AllImages.howItWorks1,
        imageLeft: false,
    },
    {
        id: '02',
        title: 'Book in minutes',
        description: 'Pick a service, choose a time that works for you, add any notes, and checkout seamlessly.',
        image: AllImages.howItWorks2,
        imageLeft: true,
    },
    {
        id: '03',
        title: 'Secure payments',
        description: 'Trusted checkout with Stripe-backed payments. Clear pricing with no hidden fees or surprises.',
        image: AllImages.howItWorks3,
        imageLeft: false,
    },
];


const features = [
    {
        id: 1,
        title: 'Verified pros',
        description: 'Every stylist is reviewed and verified before joining the platform. ',
    },
    {
        id: 2,
        title: 'Real Reviews',
        description: 'Read genuine feedback from clients who have booked and visited. ',
    },
    {
        id: 3,
        title: 'Transparent pricing',
        description: 'See exact prices upfront with no hidden charges.',
    },
    {
        id: 4,
        title: 'Easy messaging',
        description: 'Chat with your pro before and after your appointment.',
    },
    {
        id: 5,
        title: 'Flexible booking',
        description: 'Salon, mobile, or home-based — find what works for you.',
    },
    {
        id: 6,
        title: 'Secure payments',
        description: 'Your payment details are protected with industry-standard encryption.',
    },
];


const HowItWorksSection = () => {
    return (
        <section>
            <SectionBanner
                title="How Beyond Styles"
                highlight="Works"
                description="A premium booking experience designed with care."
            />

            <Container className='relative min-h-[80vh] pb-10 z-10'>
                <div className=' flex flex-col gap-16'>
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className={`flex flex-col md:flex-row items-center gap-8 ${step.imageLeft ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Text side */}
                            <div className="flex-1 flex flex-col gap-3">
                                <span className="text-secondary-color font-bold text-3xl sm:text-4xl xl:text-5xl">
                                    {step.id}
                                </span>
                                <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-base-color">
                                    {step.title}
                                </h3>
                                <p className="text-gray-500 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg">
                                    {step.description}
                                </p>
                            </div>

                            {/* Image side */}
                            <div className="flex-1 w-full">
                                <Image
                                    src={step.image}
                                    alt={step.title}
                                    width={1000}
                                    height={1000}
                                    fetchPriority='high'
                                    priority={true}
                                    className="object-cover w-full aspect-video object-top rounded-2xl "
                                />
                            </div>
                        </div>
                    ))}
                </div>
                <div className="relative pt-16 lg:pt-20">
                    <div className={`xl:text-6xl lg:text-5xl md:text-4xl sm:text-3xl text-2xl font-extrabold text-start tracking-wider font-cagliari`}>

                        <h1 className="text-base-color">
                            Why Clients Love
                        </h1>
                        <h1 className="text-secondary-color">
                            Beyond Styles
                        </h1>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
                        {features.map((feature) => (
                            <div
                                key={feature.id}
                                className="bg-white shadow-[0px_1px_3px_1px_rgba(0,0,0,0.2)]  rounded-2xl p-6 flex flex-col gap-4"
                            >
                                <GradientCard from="#99FDFF77" to="#D1B3FF77" withContainer={false} bgClassName='blur-none' className='p-3 w-fit flex justify-center items-center'>
                                    <Image src={AllIcons?.icon1} alt="Icon" width={1000} height={1000} fetchPriority='high' priority={true} className='size-5' />
                                </GradientCard>
                                <div>
                                    <h3 className="text-base-color font-bold text-lg sm:text-xl lg:text-2xl font-cagliari mb-1.5">
                                        {feature.title}
                                    </h3>
                                    <p className="text-highlight text-sm sm:text-base leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default HowItWorksSection;
