"use client";

import { Modal } from "antd";
import dayjs from "dayjs";
import { BOOKING_STATUS_LABELS } from "@/utils/bookingStatus";
import { getBookingAddress } from "@/utils/bookingLocation";
import { IBooking } from "@/types";

const sectionCardClass = "p-4 rounded-[5px] shadow-[0px_0px_5px_0.5px_rgba(0,0,0,0.05)] outline outline-offset-[1px] outline-[#E5E5E5]";
const sectionTitle = "text-sm sm:text-base lg:text-xl font-bold mb-3";
const sectionText = "text-xs sm:text-sm lg:text-base text-[#323134] font-medium mb-1";

const RESCHEDULABLE_STATUSES: IBooking["bookingStatus"][] = ["active"];

const BookingDetailsModal = ({ booking, onClose }: { booking: IBooking | null; onClose: () => void }) => {
    if (!booking) return null;

    const stylist = booking.stylistId;
    const dateLabel = booking.bookingDate
        ? `${dayjs(booking.bookingDate).format("dddd, D MMMM YYYY")} from ${booking.startTime}`
        : "—";

    const sections = [
        {
            key: "stylist",
            title: "Stylist Details",
            content: (
                <>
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
                    <div className="flex justify-between">
                        <p className={sectionText}>Status</p>
                        <p className={`${sectionText} capitalize`}>{booking.paymentStatus}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">
                            {booking.paymentStatus === "unpaid" ? "Due Online" : "Paid Online"}
                        </p>
                        <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">£{booking.paidAmount?.toFixed(2)}</p>
                    </div>
                    {booking.remainingAmount > 0 && (
                        <div className="flex justify-between">
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">Due at Appointment (Cash)</p>
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">£{booking.remainingAmount?.toFixed(2)}</p>
                        </div>
                    )}
                </>
            ),
        },
    ];

    return (
        <Modal
            open={!!booking}
            onCancel={onClose}
            footer={null}
            title={`Booking · ${BOOKING_STATUS_LABELS[booking.bookingStatus] ?? booking.bookingStatus}`}
            centered
            className="lg:w-4xl! md:w-xl w-[90%]!"
        >
            <div className="flex flex-col gap-5 mt-6 p-1 overflow-y-auto max-h-[80vh]">
                {sections.map(({ key, title, content }) => (
                    <div key={key} className={sectionCardClass}>
                        <h3 className={sectionTitle}>{title}</h3>
                        {content}
                    </div>
                ))}

                {RESCHEDULABLE_STATUSES.includes(booking.bookingStatus) && (
                    <button className="w-full bg-gray-900 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                        Reschedule
                    </button>
                )}
            </div>
        </Modal>
    );
};

export default BookingDetailsModal;
