import { Suspense } from 'react';
import SectionBanner from '../ui/SectionBanner';
import Container from '../ui/Container';
import ReuseSearchWithFiltre from '../ui/Form/ReuseSearchWithFiltre';
import SpecialistCard from '../ui/Cards/SpecialistCard';
import ReusePagination, { IMeta } from '../ui/ReusePagination';
import { IStylist } from '@/types';

const ExploreOurSpecialists = ({ stylists, meta }: { stylists: IStylist[]; meta: IMeta }) => {
    return (
        <div>
            <SectionBanner
                title="Discover Our"
                highlight="Specialists"
                wrapTitles={true}
                description="Browse through our curated selection of verified beauty experts"
            />
            <Container className='relative min-h-[80vh] pb-10 z-10 '>
                <Suspense>
                    <ReuseSearchWithFiltre isFilter={true} />
                </Suspense>
                {stylists?.length ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {stylists.map((specialist) => (
                            <SpecialistCard key={specialist._id} specialist={specialist} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500 mt-16">No stylists found.</p>
                )}
                <Suspense>
                    <ReusePagination meta={meta} />
                </Suspense>
            </Container>
        </div>
    );
};

export default ExploreOurSpecialists;
