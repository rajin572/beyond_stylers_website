"use client";

import { Suspense } from "react";
import Container from "../ui/Container";
import SectionBanner from "../ui/SectionBanner";
import ReusableTabs from "../ui/ReusableTabs";
import BookingsList from "./BookingsList";
import { BOOKING_STATUS_OPTIONS } from "@/utils/bookingStatus";
import { IMeta } from "../ui/ReusePagination";
import { IBooking, BookingStatus } from "@/types";

interface Props {
    activeStatus: BookingStatus;
    bookings: IBooking[];
    meta: IMeta | null;
}

const MyBookingsPage = ({ activeStatus, bookings, meta }: Props) => {
    // Only the active tab carries real (server-fetched) data — switching tabs
    // navigates the URL, which re-runs the server page for the new status.
    const tabs = BOOKING_STATUS_OPTIONS.map((tab) => ({
        label: tab.label,
        value: tab.value,
        content: <BookingsList bookings={bookings} meta={meta} />,
    }));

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
