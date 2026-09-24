"use client";

import { memo } from "react";
import { LuTag, LuTrash2 } from "react-icons/lu";
import { IAppliedPromo } from "@/types";

interface Props {
    promo: IAppliedPromo | null;
    value: string;
    loading: boolean;
    error: string | null;
    onChange: (value: string) => void;
    onApply: () => void;
    onRemove: () => void;
}

const BookingPromoCode = ({ promo, value, loading, error, onChange, onApply, onRemove }: Props) => {
    if (promo) {
        return (
            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2">
                    <LuTag size={16} className="text-green-600" />
                    <div>
                        <p className="text-sm font-semibold text-base-color">{promo.code}</p>
                        <p className="text-xs text-green-600">
                            Applied successfully · {promo.discountPercentage}% off
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={onRemove}
                    className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                    title="Remove promo code"
                >
                    <LuTrash2 size={16} />
                </button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-base-color">Have a coupon code? Apply it.</p>
                <span className="text-xs text-gray-400 font-normal">Optional</span>
            </div>
            <div className="flex items-start gap-2">
                <input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-secondary-color"
                />
                <button
                    type="button"
                    onClick={onApply}
                    disabled={loading || !value.trim()}
                    className="bg-secondary-color text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Applying..." : "Apply"}
                </button>
            </div>
            {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
        </div>
    );
};

export default memo(BookingPromoCode);
