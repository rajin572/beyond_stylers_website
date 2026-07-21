"use client";

import { Suspense, ReactNode } from "react";
import Container from "../ui/Container";
import SectionBanner from "../ui/SectionBanner";
import ReusableTabs from "../ui/ReusableTabs";
import { BookingStatus } from "@/types";

interface Props {
    activeStatus: BookingStatus;
    tabs: { label: string; value: BookingStatus; content: ReactNode }[];
}

const MyBookingsPage = ({ activeStatus, tabs }: Props) => {
    return (
        <div>
            <SectionBanner
                title="My"
                highlight="Bookings"
                wrapTitles={true}
                description="Track and manage your bookings with ease."
            />
            <Container className="relative min-h-[80vh] pb-10 z-10 -mt-20">
                <Suspense>
                    <ReusableTabs<BookingStatus>
                        tabs={tabs}
                        activeTab={activeStatus}
                        tabName="status"
                        align="center"
                        resetPage
                    />
                </Suspense>
            </Container>
        </div>
    );
};

export default MyBookingsPage;
