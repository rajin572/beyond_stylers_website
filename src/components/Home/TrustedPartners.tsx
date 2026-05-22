import React from 'react';
import GradientCard from '../shared/GradientCard';
import SectionHeader from '../ui/SectionHeader';
import { AllImages } from '../../../public/assets/AllImages';
import PartnersCard from '../ui/Cards/PartnersCard';
import Container from '../ui/Container';

const partners = [
    {
        id: 1,
        image: AllImages.partners1,
        name: 'Crown & Glory Studio',
        location: 'Brixton, London',
    },
    {
        id: 2,
        image: AllImages.partners2,
        name: 'Crown & Glory Studio',
        location: 'Brixton, London',
    },
    {
        id: 3,
        image: AllImages.partners3,
        name: 'Crown & Glory Studio',
        location: 'Brixton, London',
    },
    {
        id: 4,
        image: AllImages.partners4,
        name: 'Crown & Glory Studio',
        location: 'Brixton, London',
    },
];

const TrustedPartners = async () => {

    // const res = await fetchWithAuth('/data/trustedPartner.json');
    // const partners = await res.json();
    return (
        <section className="relative py-16 lg:py-20">
            <Container className='relative z-10'>
                <SectionHeader
                    subTitle="TRUSTED PARTNERS"
                    title="Discover top stylists and"
                    highlight="beauty experts"
                    description="Verified stylists, ready to bring your vision to life"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10 justify-items-center">
                    {partners.map((partner) => (
                        <PartnersCard key={partner.id} partner={partner} />
                    ))}
                </div>
            </Container>
            <GradientCard bgClassName="absolute left-0 top-[30%] -translate-y-1/2 w-[50%] min-w-[400px] h-[150px] rounded-full z-0 blur-[200px] border" from="#99FDFF" to="#D1B3FF" />
            <GradientCard bgClassName="absolute right-0 top-[70%] -translate-y-1/2 w-[50%] min-w-[400px] h-[150px] rounded-full z-0 blur-[200px] border" from="#99FDFF" to="#D1B3FF" />
        </section>
    );
};

export default TrustedPartners;