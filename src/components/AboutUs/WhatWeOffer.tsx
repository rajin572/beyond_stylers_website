import Image from 'next/image';
import Link from 'next/link';
import { AllImages } from '../../../public/assets/AllImages';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';

const offers = [
    { id: 1, label: 'Braids', image: AllImages.model1 },
    { id: 2, label: 'Locs', image: AllImages.model2 },
    { id: 3, label: 'Natural', image: AllImages.model3 },
];

const WhatWeOffer = () => {
    return (
        <Container className="py-16 lg:py-20">
            <SectionHeader
                subTitle="WHAT WE OFFER"
                title="Feel Yourself"
                highlight="More Beautiful"
            />

            <div className="grid grid-cols-3 gap-3 mt-4">
                {offers.map((offer) => (
                    <Link
                        key={offer.id}
                        href={`/portfolio/${offer.label}`}
                        className="relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer group"
                    >
                        <Image
                            src={offer.image}
                            alt={offer.label}
                            width={1000}
                            height={1000}
                            fetchPriority='high'
                            priority={true}
                            className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-4 left-4 text-white font-bold text-xl sm:text-2xl lg:text-3xl">
                            {offer.label}
                        </span>
                    </Link>
                ))}
            </div>
        </Container>
    );
};

export default WhatWeOffer;
