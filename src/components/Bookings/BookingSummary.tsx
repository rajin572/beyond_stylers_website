"use client";

import { memo } from "react";
import { Tooltip } from "antd";
import { LuInfo } from "react-icons/lu";
import { IService, IAppliedPromo } from "@/types";
import BookingDepositBreakdown, { formatMoney } from "./BookingDepositBreakdown";
import { IPaymentPlan } from "@/utils/bookingPayment";

// Client wording for the booking fee tooltip.
const BOOKING_FEE_INFO = "Protects your deposit. We hold it securely until your appointment. Non-refundable.";

interface Props {
    services: IService[];
    promo: IAppliedPromo | null;
    discount: number;
    /** Services total after promo (what the stylist charges, without the booking fee). */
    total: number;
    // What is paid online now vs at the appointment.
    paymentPlan?: IPaymentPlan | null;
}

// The booking fee is shown as its own line and included in the Total, so the client sees the
// full price and the split before paying (UK price transparency).
const BookingSummary = ({ services, promo, discount, total, paymentPlan }: Props) => {
    const fee = paymentPlan?.fee ?? 0;

    return (
        <div>
            <p className="font-semibold text-base-color text-base mb-3">Booking summary</p>
            <div className="flex flex-col gap-2 text-sm">
                {services?.map((s) => (
                    <div key={s?._id} className="flex justify-between text-gray-600">
                        <span className="truncate pr-2">{s?.serviceName}</span>
                        <span className="shrink-0">£{s?.price?.toFixed(2) ?? "0.00"}</span>
                    </div>
                ))}
                {promo && (
                    <div className="flex justify-between text-gray-500">
                        <span>
                            Promo &quot;{promo.code}&quot; ({promo.discountPercentage}%)
                        </span>
                        <span className="text-red-400">-£{discount?.toFixed(2) ?? "0.00"}</span>
                    </div>
                )}
                {fee > 0 && (
                    <div className="flex justify-between text-gray-600">
                        <span className="flex items-center gap-1.5">
                            Booking fee
                            <Tooltip title={BOOKING_FEE_INFO} trigger={["hover", "click"]}>
                                <button
                                    type="button"
                                    aria-label="What is the booking fee?"
                                    className="text-secondary-color cursor-pointer leading-none"
                                >
                                    <LuInfo size={15} />
                                </button>
                            </Tooltip>
                        </span>
                        <span className="shrink-0">{formatMoney(fee)}</span>
                    </div>
                )}
                <div className="flex justify-between font-bold text-base-color text-base pt-3 border-t border-gray-100 mt-1">
                    <span>Total</span>
                    <span>{formatMoney((total ?? 0) + fee)}</span>
                </div>
            </div>
            {paymentPlan && (
                <div className="mt-4">
                    <BookingDepositBreakdown plan={paymentPlan} />
                </div>
            )}
        </div>
    );
};

export default memo(BookingSummary);
