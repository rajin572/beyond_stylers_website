"use client";

import { useState } from "react";
import { Modal, DatePicker, TimePicker, Input } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/navigation";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { requestReschedule } from "@/service/BookingService/BookingApi";

interface Props {
    open: boolean;
    onClose: () => void;
    bookingId: string;
    onSuccess?: () => void;
}

const RescheduleRequestModal = ({ open, onClose, bookingId, onSuccess }: Props) => {
    const router = useRouter();
    const [date, setDate] = useState<Dayjs | null>(null);
    const [time, setTime] = useState<Dayjs | null>(null);
    const [reason, setReason] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const canSubmit = !!date && !!time && !!reason.trim();

    const handleSubmit = async () => {
        if (!canSubmit || !date || !time) return;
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
                    bookingDate: `${date.format("YYYY-MM-DD")}T00:00:00.000Z`,
                    startTime: time.format("h:mm A"),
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
            setDate(null);
            setTime(null);
            setReason("");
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
            className="w-[90%]! sm:w-md!"
        >
            <div className="flex flex-col gap-4 mt-4">
                <div>
                    <p className="text-sm font-medium text-base-color mb-1.5">New date</p>
                    <DatePicker
                        value={date}
                        onChange={setDate}
                        disabledDate={(current) => !!current && current < dayjs().startOf("day")}
                        className="w-full"
                    />
                </div>
                <div>
                    <p className="text-sm font-medium text-base-color mb-1.5">New time</p>
                    <TimePicker
                        value={time}
                        onChange={setTime}
                        format="h:mm A"
                        use12Hours
                        className="w-full"
                    />
                </div>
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
