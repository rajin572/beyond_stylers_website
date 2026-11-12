// Online deposit taken when a booking is paid in advance (see PROJECT_GUIDE §14).
// The backend/Stripe is the authority for what is actually charged — everything here is
// display only, computed so the customer sees the split BEFORE they confirm.
export const DEPOSIT_PERCENT = 30;

// Flat booking fee added on top of the online deposit (client request). It is charged online
// with the deposit and does not reduce the balance paid at the appointment.
export const BOOKING_FEE = 2.5;

export type PaymentMode = "deposit" | "onsite";

export interface IPaymentPlan {
    mode: PaymentMode;
    /** Paid online now (Stripe): the deposit plus {@link BOOKING_FEE}. */
    payNow: number;
    /** Booking fee included in `payNow` (0 for onsite bookings). */
    fee: number;
    /** Balance paid to the stylist at the appointment. */
    payLater: number;
}

const toPence = (value: number) => Math.round(value * 100);

/**
 * What the customer pays online vs at the appointment.
 *
 * The stylist's `needFullPayment` flag (business record) decides the mode:
 *  - `false` → the standard {@link DEPOSIT_PERCENT}% deposit plus the {@link BOOKING_FEE} booking fee
 *    online now, balance (total minus deposit) at the appointment;
 *  - `true`  → "onsite": nothing is paid online — the FULL amount is paid to the stylist at
 *    the appointment and the customer just books (confirmed by the product owner; the field name
 *    is misleading). Keep every payment-split check going through here.
 */
export const getPaymentPlan = (
    businessDetails: { needFullPayment?: boolean } | null | undefined,
    total: number
): IPaymentPlan => {
    if (businessDetails?.needFullPayment === true) {
        return { mode: "onsite", payNow: 0, fee: 0, payLater: toPence(total) / 100 };
    }
    const deposit = toPence((total * DEPOSIT_PERCENT) / 100) / 100;
    return {
        mode: "deposit",
        payNow: (toPence(deposit) + toPence(BOOKING_FEE)) / 100,
        fee: BOOKING_FEE,
        payLater: (toPence(total) - toPence(deposit)) / 100,
    };
};
