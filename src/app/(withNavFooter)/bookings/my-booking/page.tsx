import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import MyBookingsPage from "@/components/Bookings/MyBookingsPage";
import BookingsForStatus from "@/components/Bookings/BookingsForStatus";
import TabContentLoader from "@/components/shared/TabContentLoader";
import { BOOKING_STATUS_OPTIONS, isBookingStatus } from "@/utils/bookingStatus";
import { BookingStatus } from "@/types";

export const metadata = {
    title: "My Bookings",
    robots: { index: false, follow: false },
};

const MyBookingPage = async ({
    searchParams,
}: {
    searchParams: Promise<{ status?: string; page?: string }>;
}) => {
    // Only reads the URL — no I/O — so this resolves instantly and the tab bar
    // never waits on the (much slower) booking-list fetch below to update.
    const { status, page } = await searchParams;

    const token = (await cookies()).get("bsw_access_token")?.value;
    if (!token) redirect("/sign-in");

    const activeStatus: BookingStatus = isBookingStatus(status) ? status : "active";
    const pageNum = Number(page) || 1;

    // Each tab's content is its own Suspense-wrapped async Server Component —
    // it streams in independently once its own fetch resolves.
    //
    // IMPORTANT: only build the element for the ACTIVE tab. Elements passed as props
    // to a client component are rendered on the server whether or not the client ever
    // mounts them, so building all of them fired one backend request per status
    // (6 per page load / tab switch) and threw 5 of the results away.
    const tabs = BOOKING_STATUS_OPTIONS.map((opt) => ({
        label: opt.label,
        value: opt.value,
        content:
            opt.value === activeStatus ? (
                <Suspense fallback={<TabContentLoader />}>
                    <BookingsForStatus status={opt.value} page={pageNum} />
                </Suspense>
            ) : null,
    }));

    return <MyBookingsPage activeStatus={activeStatus} tabs={tabs} />;
};

export default MyBookingPage;
