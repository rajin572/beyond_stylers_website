"use client";

import { memo } from "react";
import { IService, IAppliedPromo } from "@/types";
import BookingDepositBreakdown from "./BookingDepositBreakdown";
import { IPaymentPlan } from "@/utils/bookingPayment";

interface Props {
    services: IService[];
    promo: IAppliedPromo | null;
    discount: number;
    total: number;
    // What is paid online now vs at the appointment.
    paymentPlan?: IPaymentPlan | null;
}

const BookingSummary = ({ services, promo, discount, total, paymentPlan }: Props) => (
    <div>
        <p className="font-semibold text-base-color text-sm mb-2">Booking Summary</p>
        <div className="flex flex-col gap-1.5 text-sm">
            {services?.map((s) => (
                <div key={s?._id} className="flex justify-between text-gray-500">
                    <span className="truncate pr-2">{s?.serviceName}</span>
                    <span className="shrink-0">£{s?.price?.toFixed(2) ?? "0.00"}</span>
                </div>
            ))}
            {promo && (
                <div className="flex justify-between text-gray-400">
                    <span>
                        Promo &quot;{promo.code}&quot; ({promo.discountPercentage}%)
                    </span>
                    <span className="text-red-400">-£{discount?.toFixed(2) ?? "0.00"}</span>
                </div>
            )}
            <div className="flex justify-between font-bold text-base-color pt-2 border-t border-gray-100 mt-1">
                <span>Total</span>
                <span>£{total?.toFixed(2) ?? "0.00"}</span>
            </div>
        </div>
        {paymentPlan && (
            <div className="mt-4">
                <BookingDepositBreakdown plan={paymentPlan} />
            </div>
        )}
    </div>
);

export default memo(BookingSummary);
