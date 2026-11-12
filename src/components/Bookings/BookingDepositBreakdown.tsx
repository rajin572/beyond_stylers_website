"use client";

import { memo } from "react";
import Link from "next/link";
import { LuLock } from "react-icons/lu";
import { DEPOSIT_PERCENT, IPaymentPlan } from "@/utils/bookingPayment";

export const formatMoney = (value: number) => `£${value.toFixed(2)}`;

/** Tag shown above the selected services, e.g. "30% deposit to book". */
export const paymentTagLabel = (plan: IPaymentPlan) =>
    plan.mode === "onsite" ? "Pay at appointment" : `${DEPOSIT_PERCENT}% deposit to book`;

/** Label for the primary button: "Pay £5.50 and book" (deposit + booking fee), or "Book now" when nothing is paid online. */
export const paymentButtonLabel = (plan: IPaymentPlan) =>
    plan.mode === "onsite" ? "Book now" : `Pay ${formatMoney(plan.payNow)} and book`;

// "Pay now" (online) vs "Pay at appointment" (paid to the stylist).
const BookingDepositBreakdown = ({ plan }: { plan: IPaymentPlan }) => (
    <div className="rounded-xl border border-[#c9bdf5] overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-[#eceafc] px-4 py-3">
            <div className="min-w-0">
                <p className="font-semibold text-base-color">Pay now</p>
                <p className="text-xs text-secondary-color">
                    {plan.mode === "onsite"
                        ? "Nothing to pay online"
                        : `${DEPOSIT_PERCENT}% deposit + ${formatMoney(plan.fee)} booking fee to secure your slot`}
                </p>
            </div>
            <p className="text-2xl font-bold text-base-color shrink-0">{formatMoney(plan.payNow)}</p>
        </div>
        <div className="flex items-center justify-between gap-3 bg-white px-4 py-3">
            <div className="min-w-0">
                <p className="font-semibold text-base-color">Pay at appointment</p>
                <p className="text-xs text-gray-500">
                    {plan.mode === "onsite"
                        ? "Full amount, paid to your stylist"
                        : "Remaining balance, paid to your stylist"}
                </p>
            </div>
            <p className="font-semibold text-base-color shrink-0">{formatMoney(plan.payLater)}</p>
        </div>
    </div>
);

// Only relevant when something is paid online; renders nothing for pay-at-appointment bookings.
export const SecurePaymentNote = ({ plan }: { plan: IPaymentPlan }) =>
    plan.mode === "onsite" ? null : (
    <p className="flex items-start gap-1.5 text-xs text-gray-500 leading-relaxed">
        <LuLock className="mt-0.5 size-3.5 shrink-0" />
        <span>
            Secure payment. Your deposit is refundable if you cancel within 24 hours of booking.{" "}
            <Link href="/terms-of-service" target="_blank" className="text-secondary-color underline">
                Cancellation policy
            </Link>
        </span>
    </p>
    );

export default memo(BookingDepositBreakdown);
