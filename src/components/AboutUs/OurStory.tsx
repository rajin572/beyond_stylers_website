import Image from 'next/image';
import React from 'react';
import { AllImages } from '../../../public/assets/AllImages';

const OurStory = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start py-16 lg:py-20">

            {/* Left column */}
            <div className="flex flex-col gap-6">
                <div>
                    <p className="text-secondary-color font-medium text-sm md:text-base lg:text-lg uppercase tracking-wider mb-3">
                        Our Story
                    </p>

                    <div className="mb-4">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-base-color font-extrabold font-cagliari leading-tight ">
                            A luxury hair experience,
                        </h2>

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-secondary-color font-extrabold font-cagliari leading-tight">
                            crafted uniquely for you
                        </h2>
                    </div>
                    <p className="text-secondary-color text-sm font-semibold tracking-widest uppercase mb-3">

                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-base-color leading-tight font-cagliari">
                        {' '}
                        <span className="text-secondary-color italic">

                        </span>
                    </h2>
                </div>

                <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                    Beyond Styles was created to make finding exceptional hair specialists effortless. We connect you with trusted professionals who consistently deliver beautiful, high-quality results.
                </p>

                {/* Portrait image */}
                <div className="relative w-full aspect-video rounded-3xl overflow-hidden">
                    <Image
                        src={AllImages.model1}
                        alt="Our story"
                        className="object-cover"
                        width={1000}
                        height={1000}
                        fetchPriority='high'
                        priority={true}

                    />
                </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-6 lg:pt-32">
                {/* Portrait image */}
                <div className="relative w-full aspect-video rounded-3xl overflow-hidden">
                    <Image
                        src={AllImages.model2}
                        alt="Hair specialist"
                        className="object-cover"
                        width={1000}
                        height={1000}
                        fetchPriority='high'
                        priority={true}
                    />
                </div>

                <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                    A curated space where top hair specialists showcase their artistry. Discover, book, and review with complete confidence. Every stylist is carefully selected to ensure consistent quality, professionalism, and results you&apos;ll genuinely love &mdash; without the frustration of endless scrolling or disappointing appointments. From everyday styles to special occasions, we help you find the right expert for your needs, saving time, reducing uncertainty, and elevating the entire salon experience.
                </p>
            </div>

        </div>
    );
};

export default OurStory;