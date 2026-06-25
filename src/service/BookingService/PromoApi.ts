import { clientFetch } from "@/lib/clientFetch";

// Validate a promo code against a stylist. Returns { hasPromo, discountPercentage } in `data`.
export const checkPromo = async (stylistId: string, promoCode: string) => {
    const res = await clientFetch(
        `/promo-codes/check-promo-code/${stylistId}/${encodeURIComponent(promoCode)}`,
        { method: "POST" }
    );
    return res.json();
};
