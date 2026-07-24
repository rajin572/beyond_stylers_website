import BookingsList from "./BookingsList";
import { getMyBookings } from "@/service/BookingService/BookingApi";
import { IMeta } from "@/components/ui/ReusePagination";
import { IBooking, BookingStatus } from "@/types";

interface Props {
    status: BookingStatus;
    page: number;
}

// Async Server Component — fetches only when THIS tab is the active one being
// streamed in. Kept separate from the page shell so the tab bar (activeStatus)
// never has to wait on this fetch to update.
const BookingsForStatus = async ({ status, page }: Props) => {
    const res = await getMyBookings(status, page);
    const bookings: IBooking[] = res?.data?.data ?? [];
    const meta: IMeta | null = res?.data?.meta ?? null;
    console.log("Booking", bookings)
    return <BookingsList bookings={bookings} meta={meta} />;
};

export default BookingsForStatus;
