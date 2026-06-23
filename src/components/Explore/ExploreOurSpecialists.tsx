import { Suspense } from 'react';
import SectionBanner from '../ui/SectionBanner';
import Container from '../ui/Container';
import ReuseSearchWithFiltre from '../ui/Form/ReuseSearchWithFiltre';
import SpecialistCard, { Specialist } from '../ui/Cards/SpecialistCard';
import { AllImages } from '../../../public/assets/AllImages';

const specialists: Specialist[] = [
    {
        id: 1,
        name: 'Braids by Kayla',
        location: 'Brixton, London',
        rating: 5.0,
        reviews: 189,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners1,
        profileImage: AllImages.model9,
    },
    {
        id: 2,
        name: 'The Braid Bar',
        location: 'Manchester, UK',
        rating: 4.8,
        reviews: 245,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners2,
        profileImage: AllImages.model9,
    },
    {
        id: 3,
        name: 'Knotty Hair Studio',
        location: 'Birmingham, UK',
        rating: 4.6,
        reviews: 134,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners3,
        profileImage: AllImages.model9,
    },
    {
        id: 4,
        name: 'Hair Haven',
        location: 'Liverpool, UK',
        rating: 4.9,
        reviews: 210,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners4,
        profileImage: AllImages.model9,
    },
    {
        id: 5,
        name: 'The Style Loft',
        location: 'Edinburgh, Scotland',
        rating: 4.7,
        reviews: 190,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners1,
        profileImage: AllImages.model9,
    },
    {
        id: 6,
        name: 'Twists & Turns',
        location: 'Cardiff, Wales',
        rating: 4.5,
        reviews: 150,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners2,
        profileImage: AllImages.model9,
    },
    {
        id: 7,
        name: 'Crown Braids Co.',
        location: 'Leeds, UK',
        rating: 4.8,
        reviews: 175,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners3,
        profileImage: AllImages.model9,
    },
    {
        id: 8,
        name: 'Luxe Hair Studio',
        location: 'Bristol, UK',
        rating: 4.6,
        reviews: 122,
        isOpen: false,
        distance: '0.9 km',
        coverImage: AllImages.partners4,
        profileImage: AllImages.model9,
    },
    {
        id: 9,
        name: 'The Curl Bar',
        location: 'Nottingham, UK',
        rating: 4.9,
        reviews: 203,
        isOpen: true,
        distance: '0.9 km',
        coverImage: AllImages.partners1,
        profileImage: AllImages.model9,
    },
];

const ExploreOurSpecialists = () => {
    return (
        <div>
            <SectionBanner
                title="Explore Our"
                highlight="Specialists"
                wrapTitles={true}
                description="Browse through our curated selection of verified beauty experts"
            />
            <Container className='relative min-h-[80vh] pb-10 z-10 '>
                <Suspense>
                    <ReuseSearchWithFiltre isFilter={true} />
                </Suspense>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                    {specialists?.map((specialist) => (
                        <SpecialistCard key={specialist.id} specialist={specialist} />
                    ))}
                </div>
            </Container>
        </div>
    );
};

export default ExploreOurSpecialists;
