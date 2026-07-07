import { BookingStatus } from "@/types";

export const BOOKING_STATUS_OPTIONS: { label: string; value: BookingStatus }[] = [
  { label: "Pending", value: "pending" },
  { label: "Payment Pending", value: "paymentPending" },
  { label: "Active", value: "active" },
  { label: "Reschedule Request", value: "rescheduleRequest" },
  { label: "Complete Request", value: "completeRequest" },
  { label: "Complete", value: "completed" },
  { label: "Cancel Request", value: "cancelRequest" },
  { label: "Cancel", value: "cancelled" },
];

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = BOOKING_STATUS_OPTIONS.reduce(
  (acc, o) => ({ ...acc, [o.value]: o.label }),
  {} as Record<BookingStatus, string>
);

export const BOOKING_STATUS_COLORS: Record<BookingStatus, string> = {
  pending: "text-amber-500",
  paymentPending: "text-orange-500",
  active: "text-emerald-500",
  rescheduleRequest: "text-blue-500",
  completeRequest: "text-blue-500",
  completed: "text-emerald-600",
  cancelRequest: "text-red-400",
  cancelled: "text-red-500",
};

export const isBookingStatus = (value?: string): value is BookingStatus =>
  !!value && BOOKING_STATUS_OPTIONS.some((o) => o.value === value);
