import type { BookingStatus, IBooking } from "@/types";

// "My Bookings" tabs. "pending" and "pending_payment" are deliberately excluded —
// the payment flow moves a booking through them instantly (immediate redirect to
// the payment link right after creation), so there's nothing to browse to there.
export const BOOKING_STATUS_OPTIONS: { label: string; value: BookingStatus }[] = [
  { label: "Active", value: "active" },
  { label: "Reschedule Request", value: "rescheduled" },
  { label: "Complete Request", value: "complete_request" },
  { label: "Complete", value: "completed" },
  { label: "Cancel Request", value: "cancel_request" },
  { label: "Cancel", value: "cancelled" },
];

// All 8 backend statuses still need a label — a booking can individually be
// "pending"/"pending_payment" (e.g. the modal's Pay Now button) even without a tab.
export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: "Pending",
  pending_payment: "Payment Pending",
  active: "Active",
  rescheduled: "Reschedule Request",
  complete_request: "Complete Request",
  completed: "Complete",
  cancel_request: "Cancel Request",
  cancelled: "Cancel",
};

export const BOOKING_STATUS_COLORS: Record<BookingStatus, string> = {
  pending: "text-amber-500",
  pending_payment: "text-orange-500",
  active: "text-emerald-500",
  rescheduled: "text-blue-500",
  complete_request: "text-blue-500",
  completed: "text-emerald-600",
  cancel_request: "text-red-400",
  cancelled: "text-red-500",
};

export const isBookingStatus = (value?: string): value is BookingStatus =>
  !!value && BOOKING_STATUS_OPTIONS.some((o) => o.value === value);

export const isBookingNoShow = (booking: Pick<IBooking, "bookingStatus" | "noShowStatusId">): boolean => {
  if (booking.bookingStatus !== "completed") return false;

  const noShowStatusId = booking.noShowStatusId;
  return typeof noShowStatusId === "string"
    ? noShowStatusId.trim().length > 0
    : Boolean(noShowStatusId?._id?.trim() || noShowStatusId?.id?.trim());
};
