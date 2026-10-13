import Image from 'next/image';
import Link from 'next/link';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { getServerUrl } from '@/helpers/config/envConfig';
import { ICategory } from '@/types';

interface Props {
    categories: ICategory[];
}

const WhatWeOffer = ({ categories }: Props) => {
    return (
        <Container className="py-16 lg:py-20">
            <SectionHeader
                subTitle="WHAT WE OFFER"
                title="Feel Yourself"
                highlight="More Beautiful"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                {categories?.map((cat) => (
                    <Link
                        key={cat?._id}
                        href={`/explore/${cat?._id}`}
                        className="relative rounded-2xl overflow-hidden aspect-4/3 sm:aspect-3/4 cursor-pointer group"
                    >
                        <Image
                            src={`${getServerUrl()}${cat?.categoryImage}`}
                            alt={cat?.categoryName ?? ""}
                            width={1000}
                            sizes="(min-width: 640px) 33vw, 100vw"
                            height={1000}
                            loading="lazy"
                            className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-4 left-4 text-white font-bold text-xl sm:text-2xl lg:text-3xl">
                            {cat?.categoryName}
                        </span>
                    </Link>
                ))}
            </div>
        </Container>
    );
};

export default WhatWeOffer;
