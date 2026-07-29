import ContactUsSection from '@/components/ContactUs/ContactUsSection';
import React from 'react';

export const metadata = {
    title: "Contact Us",
    description:
        "Get in touch with the Beyond Styles team. We're here to help with bookings, stylists, and any questions you have.",
    alternates: { canonical: "/contact" },
};

const page = () => {
    return (
        <div>
            <ContactUsSection />
        </div>
    );
};

export default page;