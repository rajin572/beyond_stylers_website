import SavedStylistsSection from '@/components/SavedStylists/SavedStylistsSection';
import React from 'react';

export const metadata = {
    title: "Saved Stylists",
    robots: { index: false, follow: false },
};

const page = () => {
    return (
        <div>
            <SavedStylistsSection />
        </div>
    );
};

export default page;