"use client";

import { useState } from "react";
import { Modal, Input } from "antd";
import { useRouter } from "next/navigation";
import tryCatchWrapper from "@/utils/tryCatchWrapper";

type ReasonAction = (req: {
    params: { bookingId: string };
    body: { reason?: string } & Record<string, unknown>;
}) => Promise<{ success?: boolean; message?: string } | null>;

interface Props {
    open: boolean;
    onClose: () => void;
    bookingId: string;
    action: ReasonAction;
    title: string;
    placeholder?: string;
    submitLabel: string;
    submitClassName?: string;
    toastLoadingMessage: string;
    toastSuccessMessage: string;
    onSuccess?: () => void;
    /** Extra fixed fields merged into the body alongside `reason` (e.g. { cancelId }). */
    extraBody?: Record<string, unknown>;
    /** Set false to skip the reason textarea entirely — just a confirm button. Default true. */
    requireReason?: boolean;
    /** Static context shown above the button — mainly useful when requireReason is false. */
    confirmMessage?: string;
}

// Generic action-confirmation modal for booking actions that need a reason
// (PATCH { reason, ...extraBody }) or, with requireReason={false}, just a plain
// confirm (PATCH { ...extraBody }) — reused for cancel requests and their accept/reject.
const BookingReasonModal = ({
    open,
    onClose,
    bookingId,
    action,
    title,
    placeholder,
    submitLabel,
    submitClassName = "bg-secondary-color",
    toastLoadingMessage,
    toastSuccessMessage,
    onSuccess,
    extraBody,
    requireReason = true,
    confirmMessage,
}: Props) => {
    const router = useRouter();
    const [reason, setReason] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const canSubmit = !requireReason || !!reason.trim();

    const handleSubmit = async () => {
        if (!canSubmit) return;
        setSubmitting(true);
        const res = await tryCatchWrapper(
            action,
            { params: { bookingId }, body: { ...extraBody, ...(requireReason ? { reason: reason.trim() } : {}) } },
            { toastLoadingMessage, toastSuccessMessage }
        );
        setSubmitting(false);
        if (res?.success) {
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
            title={title}
            centered
            className="w-[90%]! sm:w-md!"
        >
            <div className="flex flex-col gap-4 mt-4">
                {confirmMessage && (
                    <p className="text-sm text-[#323134]/70 leading-relaxed">{confirmMessage}</p>
                )}
                {requireReason && (
                    <div>
                        <p className="text-sm font-medium text-base-color mb-1.5">Reason</p>
                        <Input.TextArea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder={placeholder}
                            rows={3}
                        />
                    </div>
                )}
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting || !canSubmit}
                    className={`w-full ${submitClassName} text-white text-sm font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    {submitting ? "Submitting..." : submitLabel}
                </button>
            </div>
        </Modal>
    );
};

export default BookingReasonModal;
