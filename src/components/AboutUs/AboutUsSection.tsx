import Container from '../ui/Container';
import SectionBanner from '../ui/SectionBanner';
import AboutUsMissionSection from './AboutUsMissionSection';
import OurStory from './OurStory';
// import WhatWeOffer from './WhatWeOffer';
// import { ICategory } from '@/types';

// interface Props {
//     categories: ICategory[];
// }

const AboutUsSection = () => {
    return (
        <section>
            <SectionBanner
                title="Where Your Style"
                highlight="Finds Its Home"
                description="The premier destination for hair styling, connecting clients with verified specialists."
            />

            <Container className="relative min-h-[80vh] pb-10 z-10 -mt-10">
                <OurStory />
                {/* <WhatWeOffer categories={categories} /> */}
                <AboutUsMissionSection />
            </Container>
        </section>
    );
};

export default AboutUsSection;
