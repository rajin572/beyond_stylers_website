import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import MyBookingsPage from "@/components/Bookings/MyBookingsPage";
import { getMyBookings } from "@/service/BookingService/BookingApi";
import { isBookingStatus } from "@/utils/bookingStatus";
import { IMeta } from "@/components/ui/ReusePagination";
import { IBooking, BookingStatus } from "@/types";

const MyBookingPage = async ({
    searchParams,
}: {
    searchParams: Promise<{ status?: string; page?: string }>;
}) => {
    const { status, page } = await searchParams;

    const token = (await cookies()).get("bsw_access_token")?.value;
    if (!token) redirect("/sign-in");

    const activeStatus: BookingStatus = isBookingStatus(status) ? status : "pending";

    const res = await getMyBookings(activeStatus, Number(page) || 1);
    const bookings: IBooking[] = res?.data?.data ?? [];
    const meta: IMeta | null = res?.data?.meta ?? null;

    return <MyBookingsPage activeStatus={activeStatus} bookings={bookings} meta={meta} />;
};

export default MyBookingPage;
