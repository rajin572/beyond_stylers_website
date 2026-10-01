"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Modal } from "antd";
import dayjs from "dayjs";
import { toast } from "sonner";
import { LuCopy, LuCircleCheck, LuCircleX, LuClock } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { BOOKING_STATUS_LABELS, BOOKING_STATUS_COLORS, isBookingNoShow } from "@/utils/bookingStatus";
import { getBookingAddress } from "@/utils/bookingLocation";
import { useGetUserData } from "@/context/useGetUserData";
import {
    requestCancel,
    acceptCancelRequest,
    rejectCancelRequest,
    acceptOrCancelCompleteRequest,
} from "@/service/BookingService/BookingApi";
import RescheduleRequestModal from "./RescheduleRequestModal";
import BookingReasonModal from "./BookingReasonModal";
import ReviewModal from "./ReviewModal";
import FAQGenerate from "@/components/shared/FAQGenerate";
import { IBooking } from "@/types";

const sectionCardClass = "p-4 rounded-[5px] shadow-[0px_0px_5px_0.5px_rgba(0,0,0,0.05)] outline outline-offset-[1px] outline-[#E5E5E5]";
const sectionTitle = "text-sm sm:text-base lg:text-xl font-bold mb-3";
const sectionText = "text-xs sm:text-sm lg:text-base text-[#323134] font-medium mb-1";

const CANCEL_STATUS_STYLES: Record<string, string> = {
    pending: "bg-amber-50 text-amber-600 border-amber-200",
    accepted: "bg-emerald-50 text-emerald-600 border-emerald-200",
    rejected: "bg-red-50 text-red-600 border-red-200",
};

const BookingDetailsModal = ({ booking, onClose }: { booking: IBooking | null; onClose: () => void }) => {
    const [rescheduleOpen, setRescheduleOpen] = useState(false);
    const [cancelOpen, setCancelOpen] = useState(false);
    const [acceptCancelOpen, setAcceptCancelOpen] = useState(false);
    const [rejectCancelOpen, setRejectCancelOpen] = useState(false);
    const [acceptCompleteOpen, setAcceptCompleteOpen] = useState(false);
    const [declineCompleteOpen, setDeclineCompleteOpen] = useState(false);
    const [reviewOpen, setReviewOpen] = useState(false);

    // Cookie-based auth is only known on the client — gate behind `mounted` so
    // the server render and the first client render match (no hydration mismatch).
    const rawUser = useGetUserData();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const myRole = mounted ? rawUser?.role : undefined;

    if (!booking) return null;
    const stylist = booking.stylistId;
    const hasAdvancePayment = booking.needPayment === true;
    const isNoShow = isBookingNoShow(booking);

    // ── Refund eligibility check based on 24h window from createdAt ──
    const hasCreatedAt = Boolean(booking.createdAt && dayjs(booking.createdAt).isValid());
    const createdDate = hasCreatedAt ? dayjs(booking.createdAt) : null;
    const now = dayjs();
    const diffMinutes = createdDate ? now.diff(createdDate, "minute") : 0;
    const isPast24Hours = hasCreatedAt ? diffMinutes >= 24 * 60 : false;
    const createdFormatted = createdDate ? createdDate.format("D MMMM YYYY, h:mm A") : null;

    const remainingMinutes = Math.max(0, 24 * 60 - diffMinutes);
    const remainingHours = Math.floor(remainingMinutes / 60);
    const remainingMins = remainingMinutes % 60;
    const remainingTimeText = remainingHours > 0
        ? `${remainingHours}h ${remainingMins}m left`
        : `${remainingMins}m left`;

    const refundWarningNotice = (
        <div className={`p-3.5 rounded-xl border text-xs flex flex-col gap-2.5 ${
            isPast24Hours
                ? "bg-red-50/70 border-red-200 text-red-950"
                : "bg-emerald-50/70 border-emerald-200 text-emerald-950"
        }`}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-bold flex items-center gap-1.5 text-xs">
                    {isPast24Hours ? (
                        <LuCircleX size={16} className="text-red-600 shrink-0" />
                    ) : (
                        <LuCircleCheck size={16} className="text-emerald-600 shrink-0" />
                    )}
                    Refund Possibility:
                </span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    isPast24Hours
                        ? "bg-red-100/80 text-red-700 border-red-300"
                        : "bg-emerald-100/80 text-emerald-800 border-emerald-300"
                }`}>
                    {isPast24Hours ? "Non-Refundable (Past 24h)" : `Eligible for Refund (${remainingTimeText})`}
                </span>
            </div>

            <p className="leading-relaxed text-xs">
                {isPast24Hours
                    ? "More than 24 hours have passed since this booking was placed. According to our cancellation policy, you will not receive any refund upon cancellation."
                    : `This booking is within the 24-hour window from creation (${remainingTimeText}). You are eligible for a refund upon cancellation.`}
            </p>

            <div className="pt-2 border-t border-black/5 flex flex-col gap-1 text-[11px] text-[#323134]/80">
                {createdFormatted && (
                    <p className="flex items-center gap-1.5">
                        <LuClock size={13} className="text-gray-400 shrink-0" />
                        <span><strong>Booked on:</strong> {createdFormatted}</span>
                    </p>
                )}
                <p className="text-[10px] text-gray-500 italic mt-0.5">
                    Policy: Cancellations requested within 24 hours of booking are eligible for refund; cancellations after 24 hours will not receive any refund.
                </p>
            </div>
        </div>
    );

    const handleCopyOrderId = async () => {
        if (!booking.customOrderId) return;
        await navigator.clipboard.writeText(booking.customOrderId);
        toast.success("Order ID copied!");
    };

    const dateLabel = booking.bookingDate
        ? `${dayjs(booking.bookingDate).format("dddd, D MMMM YYYY")} from ${booking.startTime}`
        : "—";

    // Newest first — used both for the full-history accordion and to identify
    // the current (latest) attempt for Accept/Reject gating + cancelId.
    const cancelHistory = booking.canceledReason?.length
        ? [...booking.canceledReason].sort(
            (a, b) => new Date(b.cancelTime).getTime() - new Date(a.cancelTime).getTime()
        )
        : [];
    const latestCancelReason = cancelHistory[0] ?? null;

    const rescheduleDateData = booking.rescheduleDate;

    const sections = [
        {
            key: "stylist",
            title: "Stylist Details",
            content: (
                <>
                    {stylist?.businessDetailsId?.businessName ? (
                        <Link
                            href={`/beauty-pros/${encodeURIComponent(stylist.businessDetailsId.businessName)}`}
                            onClick={onClose}
                            className={`${sectionText} text-secondary-color! hover:underline w-fit block`}
                        >
                            {stylist.businessDetailsId.businessName}
                        </Link>
                    ) : (
                        <p className={sectionText}>{stylist?.businessDetailsId?.businessName ?? "—"}</p>
                    )}
                    <p className={sectionText}>{stylist?.email ?? "—"}</p>
                    <p className={sectionText}>{stylist?.phone ?? "—"}</p>
                </>
            ),
        },
        {
            key: "date",
            title: "Date and time",
            content: <p className={sectionText}>{dateLabel}</p>,
        },
        {
            key: "location",
            title: "Location",
            content: <p className={sectionText}>{getBookingAddress(booking)}</p>,
        },
        ...(booking.notes
            ? [{
                key: "notes",
                title: "Notes",
                content: <p className={sectionText}>{booking.notes}</p>,
            }]
            : []),
        {
            key: "service",
            title: "Service",
            content: (
                <>
                    {booking.serviceIds?.map((s) => (
                        <div key={s._id} className="flex justify-between">
                            <p className={sectionText}>{s.serviceName}</p>
                            <p className={sectionText}>£{s.price?.toFixed(2)}</p>
                        </div>
                    ))}
                    {booking.promoCodeId && (
                        <div className="flex justify-between">
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">
                                Promo &quot;<span className="font-semibold text-base-color">{booking.promoCodeId.code}</span>&quot;
                            </p>
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">
                                -£{booking.discountAmount?.toFixed(2)}
                            </p>
                        </div>
                    )}
                    <div className="flex justify-between pt-3 mt-1 border-t border-neutral-100">
                        <p className={sectionText}>Total</p>
                        <p className={sectionText}>£{booking.totalAmount?.toFixed(2)}</p>
                    </div>
                </>
            ),
        },
        {
            key: "payment",
            title: "Payment",
            content: (
                <>
                    {hasAdvancePayment && (
                        <div className="flex justify-between">
                            <p className={sectionText}>Status</p>
                            <p className={`${sectionText} capitalize`}>{booking.paymentStatus}</p>
                        </div>
                    )}
                    {hasAdvancePayment && (
                        <div className="flex justify-between">
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">
                                {booking.paymentStatus === "unpaid" ? "Due Online Payment" : "Paid Online"}
                            </p>
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">£{booking.paidAmount?.toFixed(2)}</p>
                        </div>
                    )}
                    {booking.remainingAmount > 0 && (
                        <div className="flex justify-between">
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">Due at Appointment (Cash)</p>
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">£{booking.remainingAmount?.toFixed(2)}</p>
                        </div>
                    )}
                    {hasAdvancePayment && booking.bookingStatus === "cancelled" && booking.refundOrReleasedStatus === "pending" && (
                        <div className="flex justify-between mt-2">
                            <p className="text-xs sm:text-sm text-amber-600 font-medium">Refund Pending</p>
                        </div>
                    )}
                    {hasAdvancePayment && booking.bookingStatus === "cancelled" && booking.refundOrReleasedStatus === "refunded" && (
                        <div className="flex justify-between mt-2">
                            <p className="text-xs sm:text-sm text-secondary-color font-medium">Fully Refunded</p>
                            <p className="text-xs sm:text-sm text-secondary-color font-medium">£{(booking.userGetAmount ?? 0).toFixed(2)}</p>
                        </div>
                    )}
                    {hasAdvancePayment && booking.bookingStatus === "cancelled" && booking.refundOrReleasedStatus === "partially_distributed" && (
                        <div className="flex justify-between mt-2">
                            <p className="text-xs sm:text-sm text-secondary-color font-medium">Partial Refund</p>
                            <p className="text-xs sm:text-sm text-secondary-color font-medium">£{(booking.userGetAmount ?? 0).toFixed(2)}</p>
                        </div>
                    )}
                    {hasAdvancePayment && booking.bookingStatus === "cancelled" && booking.refundOrReleasedStatus === "released" && (
                        <div className="flex justify-between mt-2">
                            <p className="text-xs sm:text-sm text-red-500 font-medium">Refund not possible</p>
                        </div>
                    )}
                </>
            ),
        },
        ...(
            booking.bookingStatus === "rescheduled" && rescheduleDateData
                ? [
                    {
                        key: "rescheduled-details",
                        title: "Rescheduled Details",
                        content: (
                            <div className="space-y-3 bg-secondary-color/5 border border-secondary-color p-3 rounded-[5px]">
                                <div className="flex justify-between">
                                    <p className={sectionText}>New Date</p>
                                    <p className={sectionText}>
                                        {dayjs(rescheduleDateData.bookingDate).format(
                                            "dddd, D MMMM YYYY"
                                        )}
                                    </p>
                                </div>

                                <div className="flex justify-between">
                                    <p className={sectionText}>Start Time</p>
                                    <p className={sectionText}>
                                        {rescheduleDateData.startTime}
                                    </p>
                                </div>

                                <div>
                                    <p className={sectionText}>Reason</p>
                                    <p className="text-sm text-[#323134]/70">
                                        {rescheduleDateData.rescheduleReason}
                                    </p>
                                </div>
                            </div>
                        ),
                    },
                ]
                : []
        ),
        ...(["active", "cancel_request", "cancelled"].includes(booking.bookingStatus) && cancelHistory.length > 0
            ? [{
                key: "cancel-reason",
                title: "Cancellation Reason",
                content: (
                    <FAQGenerate
                        variant="card"
                        multipleOpen
                        className="flex flex-col gap-2"
                        accordionsData={cancelHistory.map((entry) => ({
                            title: (
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${CANCEL_STATUS_STYLES[entry.status] ?? "bg-gray-50 text-gray-600 border-gray-200"}`}>
                                        {entry.status}
                                    </span>
                                    <span className="text-sm font-semibold text-base-color capitalize">{entry.canceledBy}</span>
                                    <span className="text-xs text-gray-400">
                                        · {dayjs(entry.cancelTime).format("D MMM YYYY, h:mm A")}
                                    </span>
                                </div>
                            ),
                            content: <p className={`${sectionText} px-5 pb-5`}>{entry.reason}</p>,
                        }))}
                    />
                ),
            }]
            : []),
        ...(["completed", "cancelled"].includes(booking.bookingStatus) && booking.reviewId
            ? [{
                key: "review",
                title: "Your Review",
                content: (
                    <div className="space-y-3">
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <FaStar
                                    key={star}
                                    size={18}
                                    className={
                                        star <= booking.reviewId!.rating
                                            ? "text-secondary-color"
                                            : "text-gray-300"
                                    }
                                />
                            ))}
                        </div>
                        <p className={sectionText}>{booking.reviewId.comment}</p>
                        {booking.reviewId.reply?.trim() && (
                            <div className="bg-secondary-color/5 border border-secondary-color p-3 rounded-[5px]">
                                <p className="text-xs sm:text-sm font-bold text-base-color mb-1">
                                    Stylist&apos;s Reply
                                </p>
                                <p className="text-xs sm:text-sm text-[#323134]/70">
                                    {booking.reviewId.reply}
                                </p>
                            </div>
                        )}
                    </div>
                ),
            }]
            : []),
    ];

    return (
        <Modal
            open={!!booking}
            onCancel={onClose}
            footer={null}
            title={
                <div className="flex items-center justify-between gap-3 pr-8">
                    <span className="font-bold flex items-center gap-1.5">
                        {booking.customOrderId ? `Order #${booking.customOrderId}` : "Booking"}
                        {booking.customOrderId && (
                            <button
                                type="button"
                                onClick={handleCopyOrderId}
                                title="Copy order ID"
                                className="text-gray-400 hover:text-secondary-color transition-colors cursor-pointer"
                            >
                                <LuCopy size={15} />
                            </button>
                        )}
                    </span>
                    <span className={`text-xs sm:text-sm font-semibold ${isNoShow ? "text-amber-600" : BOOKING_STATUS_COLORS[booking.bookingStatus] ?? "text-gray-500"}`}>
                        {isNoShow ? "No-show" : BOOKING_STATUS_LABELS[booking.bookingStatus] ?? booking.bookingStatus}
                    </span>
                </div>
            }
            centered
            className="lg:w-4xl! md:w-xl w-[90%]!"
        >
            <div className="flex flex-col gap-5 mt-6 p-1 overflow-y-auto max-h-[80vh]">
                <span className="inline-block w-fit text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-secondary-color border border-violet-200">
                    {hasAdvancePayment ? "Advance payment booking" : "Onsite payment booking"}
                </span>

                {sections.map(({ key, title, content }) => (
                    <div key={key} className={sectionCardClass}>
                        <h3 className={sectionTitle}>{title}</h3>
                        {content}
                    </div>
                ))}

                {booking.bookingStatus === "active" && (
                    <div className="flex flex-col gap-2.5">
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setCancelOpen(true)}
                                className="flex-1 bg-white text-red-500 border border-red-200 text-sm font-semibold py-3.5 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => setRescheduleOpen(true)}
                                className="flex-1 bg-gray-900 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
                            >
                                Reschedule
                            </button>
                        </div>
                        {hasAdvancePayment && (
                            <div className={`p-2.5 rounded-lg border text-xs flex items-center justify-between gap-2 flex-wrap ${
                                isPast24Hours
                                    ? "bg-red-50/60 border-red-200 text-red-800"
                                    : "bg-emerald-50/60 border-emerald-200 text-emerald-800"
                            }`}>
                                <div className="flex items-center gap-1.5">
                                    {isPast24Hours ? (
                                        <LuCircleX size={14} className="text-red-500 shrink-0" />
                                    ) : (
                                        <LuCircleCheck size={14} className="text-emerald-600 shrink-0" />
                                    )}
                                    <span className="font-semibold text-[11px]">
                                        {isPast24Hours
                                            ? "Cancellation: Non-refundable (24h passed)"
                                            : `Cancellation: Eligible for refund (${remainingTimeText})`}
                                    </span>
                                </div>
                                {createdFormatted && (
                                    <span className="text-[11px] text-gray-500">
                                        Booked: {createdFormatted}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Whoever requested the cancellation can't also accept/reject their own request —
                    only show these to the other party. */}
                {booking.bookingStatus === "cancel_request" &&
                    !!latestCancelReason &&
                    myRole !== latestCancelReason.canceledBy && (
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setRejectCancelOpen(true)}
                                className="flex-1 bg-white text-red-500 border border-red-200 text-sm font-semibold py-3.5 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
                            >
                                Reject
                            </button>
                            <button
                                type="button"
                                onClick={() => setAcceptCancelOpen(true)}
                                className="flex-1 bg-emerald-600 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
                            >
                                Accept
                            </button>
                        </div>
                    )}

                {booking.bookingStatus === "complete_request" && (
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={() => setDeclineCompleteOpen(true)}
                            className="flex-1 bg-white text-red-500 border border-red-200 text-sm font-semibold py-3.5 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
                        >
                            Decline
                        </button>
                        <button
                            type="button"
                            onClick={() => setAcceptCompleteOpen(true)}
                            className="flex-1 bg-emerald-600 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                            Accept
                        </button>
                    </div>
                )}

                {booking.bookingStatus === "completed" && !isNoShow && !booking.reviewId && (
                    <button
                        type="button"
                        onClick={() => setReviewOpen(true)}
                        className="w-full bg-secondary-color text-white text-sm font-semibold py-3.5 rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
                    >
                        Leave a Review
                    </button>
                )}
                {isNoShow && (
                    <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
                        The client did not attend this booking, and it was not cancelled. This booking has been marked as a no-show.
                    </p>
                )}
            </div>

            <RescheduleRequestModal
                open={rescheduleOpen}
                onClose={() => setRescheduleOpen(false)}
                bookingId={booking._id}
                stylistId={booking.stylistId._id}
                services={booking.serviceIds}
                onSuccess={onClose}
            />
            <BookingReasonModal
                open={cancelOpen}
                onClose={() => setCancelOpen(false)}
                bookingId={booking._id}
                action={requestCancel}
                title="Request Cancellation"
                warningNotice={hasAdvancePayment ? refundWarningNotice : undefined}
                placeholder="Why do you want to cancel this booking?"
                submitLabel="Confirm Cancellation"
                submitClassName="bg-red-500"
                toastLoadingMessage="Sending cancellation request..."
                toastSuccessMessage="Cancellation request sent!"
                onSuccess={onClose}
            />
            <BookingReasonModal
                open={acceptCancelOpen}
                onClose={() => setAcceptCancelOpen(false)}
                bookingId={booking._id}
                action={acceptCancelRequest}
                title="Accept Cancellation Request"
                confirmMessage="Are you sure you want to accept this cancellation request? The booking will be cancelled."
                submitLabel="Accept"
                submitClassName="bg-emerald-600"
                toastLoadingMessage="Accepting cancellation request..."
                toastSuccessMessage="Cancellation request accepted!"
                onSuccess={onClose}
                extraBody={{ cancelId: latestCancelReason?._id }}
                requireReason={false}
            />
            <BookingReasonModal
                open={rejectCancelOpen}
                onClose={() => setRejectCancelOpen(false)}
                bookingId={booking._id}
                action={rejectCancelRequest}
                title="Reject Cancellation Request"
                confirmMessage="Are you sure you want to reject this cancellation request? The booking will remain active."
                submitLabel="Reject"
                submitClassName="bg-red-500"
                toastLoadingMessage="Rejecting cancellation request..."
                toastSuccessMessage="Cancellation request rejected!"
                onSuccess={onClose}
                extraBody={{ cancelId: latestCancelReason?._id }}
                requireReason={false}
            />
            <BookingReasonModal
                open={acceptCompleteOpen}
                onClose={() => setAcceptCompleteOpen(false)}
                bookingId={booking._id}
                action={acceptOrCancelCompleteRequest}
                title="Accept Complete Request"
                confirmMessage="Are you sure you want to accept this complete request? The booking will be marked as completed."
                submitLabel="Accept"
                submitClassName="bg-emerald-600"
                toastLoadingMessage="Accepting complete request..."
                toastSuccessMessage="Complete request accepted!"
                onSuccess={onClose}
                extraBody={{ type: "accept" }}
                requireReason={false}
            />
            <BookingReasonModal
                open={declineCompleteOpen}
                onClose={() => setDeclineCompleteOpen(false)}
                bookingId={booking._id}
                action={acceptOrCancelCompleteRequest}
                title="Decline Complete Request"
                confirmMessage="Are you sure you want to decline this complete request?"
                submitLabel="Decline"
                submitClassName="bg-red-500"
                toastLoadingMessage="Declining complete request..."
                toastSuccessMessage="Complete request declined!"
                onSuccess={onClose}
                extraBody={{ type: "cancel" }}
                requireReason={false}
            />
            <ReviewModal
                open={reviewOpen}
                onClose={() => setReviewOpen(false)}
                bookingId={booking._id}
                onSuccess={onClose}
            />
        </Modal>
    );
};

export default BookingDetailsModal;
