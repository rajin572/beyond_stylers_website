// Online deposit taken when a booking is paid in advance (see PROJECT_GUIDE §14).
// The backend/Stripe is the authority for what is actually charged — everything here is
// display only, computed so the customer sees the split BEFORE they confirm.
export const DEPOSIT_PERCENT = 30;

export type PaymentMode = "deposit" | "onsite";

export interface IPaymentPlan {
    mode: PaymentMode;
    /** Paid online now (Stripe). */
    payNow: number;
    /** Balance paid to the stylist at the appointment. */
    payLater: number;
}

const toPence = (value: number) => Math.round(value * 100);

/**
 * What the customer pays online vs at the appointment.
 *
 * The stylist's `needFullPayment` flag (business record) decides the mode:
 *  - `false` → the standard {@link DEPOSIT_PERCENT}% deposit online now, balance at the
 *    appointment (verified: a stylist with `needFullPayment: false` produced a 30% Stripe payment);
 *  - `true`  → "onsite": nothing is paid online — the FULL amount is paid to the stylist at
 *    the appointment and the customer just books (confirmed by the product owner; the field name
 *    is misleading). Keep every payment-split check going through here.
 */
export const getPaymentPlan = (
    businessDetails: { needFullPayment?: boolean } | null | undefined,
    total: number
): IPaymentPlan => {
    if (businessDetails?.needFullPayment === true) {
        return { mode: "onsite", payNow: 0, payLater: toPence(total) / 100 };
    }
    const payNow = Math.round((total * DEPOSIT_PERCENT) / 100 * 100) / 100;
    return { mode: "deposit", payNow, payLater: toPence(total - payNow) / 100 };
};
