import React from 'react';
import Container from '../ui/Container';
import SectionBanner from '../ui/SectionBanner';
import ReuseSearchWithFiltre from '../ui/Form/ReuseSearchWithFiltre';
import { AllImages } from '../../../public/assets/AllImages';
import LooksCard from '../ui/Cards/LooksCard';

const looks = [
    { id: 1, label: 'Braids', image: AllImages.model1 },
    { id: 2, label: 'Locs', image: AllImages.model2 },
    { id: 3, label: 'Natural', image: AllImages.model3 },
    { id: 4, label: 'Weaves', image: AllImages.model4 },
    { id: 5, label: 'Twists', image: AllImages.model5 },
    { id: 6, label: 'Haircut', image: AllImages.model6 },
    { id: 7, label: 'Perm', image: AllImages.model7 },
    { id: 8, label: 'Hair Color', image: AllImages.model8 },
    { id: 9, label: 'Wigs', image: AllImages.model9 },
    { id: 9, label: 'Wigs', image: AllImages.partners1 },
];

const ChooseLooks = () => {
    return (
        <section>
            <SectionBanner
                title="Choose your"
                highlight="favorite Portfolio"
                wrapTitles={false}
                description="We'll personalize recommendations and filters for you."
            />
            <Container className='relative min-h-[80vh] pb-10 z-10 -mt-15'>
                <ReuseSearchWithFiltre />

                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 mt-8">
                    {looks.map((look) => (
                        <LooksCard key={look.id} look={look} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default ChooseLooks;
