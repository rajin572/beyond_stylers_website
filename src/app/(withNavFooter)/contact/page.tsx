import ContactUsSection from '@/components/ContactUs/ContactUsSection';
import React from 'react';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
    title: "Contact Us",
    description:
        "Get in touch with the Beyond Styles team. We're here to help with bookings, stylists, and any questions you have.",
    path: "/contact",
});

const page = () => {
    return (
        <div>
            <ContactUsSection />
        </div>
    );
};

export default page;