"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "antd";

const sectionCardClass = "p-4 rounded-[5px] shadow-[0px_0px_5px_0.5px_rgba(0,0,0,0.05)] outline outline-offset-[1px] outline-[#E5E5E5]";
const sectionTitle = "text-sm sm:text-base lg:text-xl font-bold mb-3";
const sectionText = "text-xs sm:text-sm lg:text-base text-[#323134] font-medium mb-1";

const BookingDetailsModal = ({ booking, onClose }: { booking: any; onClose: () => void }) => {
    const sections = [
        {
            key: "stylist",
            title: "Stylists Details",
            content: (
                <>
                    <p className={sectionText}>{booking?.providerName}</p>
                    <p className={sectionText}>{booking?.providerEmail}</p>
                    <p className={sectionText}>{booking?.providerPhone}</p>
                </>
            ),
        },
        {
            key: "date",
            title: "Date and time",
            content: <p className={sectionText}>{booking?.date}</p>,
        },
        {
            key: "location",
            title: "Location",
            content: <p className={sectionText}>{booking?.address}</p>,
        },
        {
            key: "notes",
            title: "Notes",
            content: <p className={sectionText}>{booking?.notes}</p>,
        },
        {
            key: "service",
            title: "Service",
            content: (
                <>
                    <div className="flex justify-between">
                        <p className={sectionText}>{booking?.service}</p>
                        <p className={sectionText}>£{booking?.servicePrice}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">Booking fee</p>
                        <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">£{booking?.bookingFee}</p>
                    </div>
                    {booking?.promoCode && (
                        <div className="flex justify-between">
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">
                                Promo &quot;<span className="font-semibold text-base-color">{booking?.promoCode}</span>&quot;
                            </p>
                            <p className="text-xs sm:text-sm text-[#323134]/50 font-medium">
                                -£{booking?.promoDiscount}
                            </p>
                        </div>
                    )}
                    <div className="flex justify-between pt-3 mt-1 border-t border-neutral-100">
                        <p className={sectionText}>Total</p>
                        <p className={sectionText}>£{booking?.total}</p>
                    </div>
                </>
            ),
        },
    ];

    return (
        <Modal
            open={!!booking}
            onCancel={onClose}
            footer={null}
            title={`Booking #${String(booking?.id).padStart(5, "0")}`}
            centered
            className="lg:w-4xl! md:w-xl w-[90%]!"
        >
            <div className="flex flex-col gap-5 mt-6  p-1 overflow-y-auto max-h-[90vh]">
                {sections.map(({ key, title, content }) => (
                    <div key={key} className={sectionCardClass}>
                        <h3 className={sectionTitle}>{title}</h3>
                        {content}
                    </div>
                ))}

                {/* Reschedule Button */}
                <button className="w-full bg-gray-900 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                    Reschedule
                </button>
            </div>
        </Modal>
    );
};

export default BookingDetailsModal;
