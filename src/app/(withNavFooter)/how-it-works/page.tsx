import HowItWorksSection from '@/components/HowItWorks/HowItWorksSection';
import React from 'react';

export const metadata = {
    title: "How It Works",
    description:
        "See how easy it is to find a stylist, browse portfolios, read reviews, and book beauty appointments online with Beyond Styles.",
    alternates: { canonical: "/how-it-works" },
};

const page = () => {
    return (
        <div>
            <HowItWorksSection />
        </div>
    );
};

export default page;