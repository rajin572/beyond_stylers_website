"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Modal, Input } from "antd";
import type { CalendarProps } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/navigation";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { requestReschedule } from "@/service/BookingService/BookingApi";
import { getStylistAvailability } from "@/service/StylistService/StylistClientApi";
import BookingDateTimePicker from "@/components/Bookings/BookingDateTimePicker";
import SpinLoader from "@/components/ui/SpinLoader";
import {
    parseDurationToMinutes,
    getScheduleForDate,
    isDateInTimeOff,
    generateDaySlots,
    isSlotBooked,
} from "@/utils/bookingSlots";
import { IStylistAvailability, IActiveBooking, IBookingServiceItem } from "@/types";

interface Props {
    open: boolean;
    onClose: () => void;
    bookingId: string;
    stylistId: string;
    services: IBookingServiceItem[];
    onSuccess?: () => void;
}

const RescheduleRequestModal = ({ open, onClose, bookingId, stylistId, services, onSuccess }: Props) => {
    const router = useRouter();
    const [availability, setAvailability] = useState<IStylistAvailability | null>(null);
    const [activeBooking, setActiveBooking] = useState<IActiveBooking[]>([]);
    const [loadingAvailability, setLoadingAvailability] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
    const [startTime, setStartTime] = useState<string | null>(null);
    const [reason, setReason] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Fetch the stylist's current availability each time the modal opens.
    useEffect(() => {
        if (!open || !stylistId) return;
        setLoadingAvailability(true);
        getStylistAvailability(stylistId)
            .then((res) => {
                setAvailability(res?.success ? res?.data?.availabilityData?.[0] ?? null : null);
                // Exclude this booking's own current slot — rescheduling shouldn't
                // block the user from re-picking the time they're already in.
                const bookings: IActiveBooking[] = res?.success ? res?.data?.activeBookings ?? [] : [];
                setActiveBooking(bookings.filter((b) => b._id !== bookingId));
            })
            .finally(() => setLoadingAvailability(false));
    }, [open, stylistId, bookingId]);
    // Reset local state whenever the modal closes.
    useEffect(() => {
        if (open) return;
        setSelectedDate(dayjs());
        setStartTime(null);
        setReason("");
        setAvailability(null);
        setActiveBooking([]);
    }, [open]);

    const totalDuration = useMemo(
        () => services.reduce((acc, s) => acc + parseDurationToMinutes(s.duration), 0),
        [services]
    );

    const slots = useMemo(() => {
        if (!availability) return [];
        const day = getScheduleForDate(selectedDate, availability.schedule);
        if (!day) return [];
        if (isDateInTimeOff(selectedDate, availability.timeOff)) return [];
        const isToday = selectedDate.isSame(dayjs(), "day");
        const now = dayjs();
        const daySlots = generateDaySlots(day, totalDuration, isToday, now.hour() * 60 + now.minute());
        return daySlots.filter((slot) => !isSlotBooked(selectedDate, slot, activeBooking, totalDuration));
    }, [availability, selectedDate, totalDuration, activeBooking]);

    useEffect(() => {
        if (startTime && !slots.includes(startTime)) setStartTime(null);
    }, [slots, startTime]);

    const disabledDate: CalendarProps<Dayjs>["disabledDate"] = useCallback(
        (current: Dayjs) => {
            if (current && current < dayjs().startOf("day")) return true;
            if (!availability) return false;
            const day = getScheduleForDate(current, availability.schedule);
            if (!day || !day.isActive) return true;
            return isDateInTimeOff(current, availability.timeOff);
        },
        [availability]
    );

    const handleDateChange = useCallback((date: Dayjs) => {
        setSelectedDate(date);
        setStartTime(null);
    }, []);

    const canSubmit = !!startTime && !!reason.trim();

    const handleSubmit = async () => {
        if (!canSubmit || !startTime) return;
        setSubmitting(true);
        const res = await tryCatchWrapper(
            requestReschedule,
            {
                params: { bookingId },
                body: {
                    // Build midnight-UTC directly from the picked Y-M-D — never run it
                    // through toISOString() on a local dayjs object, since that performs
                    // a real timezone conversion and can shift the calendar date itself
                    // (e.g. local midnight in UTC+6 becomes 18:00 the previous day in UTC).
                    bookingDate: `${selectedDate.format("YYYY-MM-DD")}T00:00:00.000Z`,
                    startTime,
                    rescheduleReason: reason.trim(),
                },
            },
            {
                toastLoadingMessage: "Sending reschedule request...",
                toastSuccessMessage: "Reschedule request sent!",
            }
        );
        setSubmitting(false);
        if (res?.success) {
            onClose();
            onSuccess?.();
            router.refresh();
        }
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title="Request Reschedule"
            centered
            className="w-[90%]! sm:w-lg! lg:w-3xl!"
        >
            <div className="flex flex-col gap-4 mt-4">
                {loadingAvailability ? (
                    <div className="h-64">
                        <SpinLoader />
                    </div>
                ) : (
                    <BookingDateTimePicker
                        selectedDate={selectedDate}
                        onDateChange={handleDateChange}
                        startTime={startTime}
                        onSelectTime={setStartTime}
                        slots={slots}
                        totalDuration={totalDuration}
                        disabledDate={disabledDate}
                    />
                )}
                <div>
                    <p className="text-sm font-medium text-base-color mb-1.5">Reason</p>
                    <Input.TextArea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Why do you need to reschedule?"
                        rows={3}
                    />
                </div>
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting || !canSubmit}
                    className="w-full bg-secondary-color text-white text-sm font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {submitting ? "Sending..." : "Send Request"}
                </button>
            </div>
        </Modal>
    );
};

export default RescheduleRequestModal;
