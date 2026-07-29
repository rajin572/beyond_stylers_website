import HowItWorksSection from '@/components/HowItWorks/HowItWorksSection';
import React from 'react';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
    title: "How It Works",
    description:
        "See how easy it is to find a stylist, browse portfolios, read reviews, and book beauty appointments online with Beyond Styles.",
    path: "/how-it-works",
});

const page = () => {
    return (
        <div>
            <HowItWorksSection />
        </div>
    );
};

export default page;