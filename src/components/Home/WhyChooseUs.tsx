import React from 'react';
import GradientCard from '../shared/GradientCard';
import SectionHeader from '../ui/SectionHeader';
import {
    PiShieldCheckDuotone,
    PiStarDuotone,
    PiCalendarCheckDuotone,
    PiScissorsDuotone,
    PiHeartDuotone,
    PiCrownDuotone,
} from 'react-icons/pi';
import Image from 'next/image';
import { AllIcons } from '../../../public/assets/AllImages';

const features = [
    {
        id: 1,
        icon: <PiShieldCheckDuotone className="size-7 text-secondary-color" />,
        title: 'Verified Professionals',
        description: 'Every stylist is vetted and verified to ensure quality and trust.',
    },
    {
        id: 2,
        icon: <PiStarDuotone className="size-7 text-secondary-color" />,
        title: 'Real Reviews',
        description: 'Authentic reviews from real clients help you make informed choices.',
    },
    {
        id: 3,
        icon: <PiCalendarCheckDuotone className="size-7 text-secondary-color" />,
        title: 'Easy Booking',
        description: 'Book appointments instantly with our seamless scheduling system.',
    },
    {
        id: 4,
        icon: <PiScissorsDuotone className="size-7 text-secondary-color" />,
        title: 'Expert Specialists',
        description: 'Find experts in braids, locs, natural hair, and more textures.',
    },
    {
        id: 5,
        icon: <PiHeartDuotone className="size-7 text-secondary-color" />,
        title: 'Personalized Match',
        description: 'Get matched with stylists who understand your unique needs.',
    },
    {
        id: 6,
        icon: <PiCrownDuotone className="size-7 text-secondary-color" />,
        title: 'Premium Experience',
        description: 'Enjoy a luxury experience from booking to final look.',
    },
];

const WhyChooseUs = () => {
    return (
        <GradientCard from="#99FDFF80" to="#D1B3FF80">
            <section className="relative py-16 lg:py-20">
                <SectionHeader
                    subTitle="WHY CHOOSE US"
                    title="Everything You Need for"
                    highlight="Stunning Style"
                    description={`We've built a platform that puts your beauty journey first, with features designed to make finding and booking your perfect stylist effortless.`}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="bg-white/70 backdrop-blur-sm border border-white rounded-2xl p-6 flex flex-col gap-4"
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
            </section>
        </GradientCard>
    );
};

export default WhyChooseUs;