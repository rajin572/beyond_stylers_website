"use client";

import { memo } from "react";
import { LuFileText } from "react-icons/lu";

interface Props {
    value: string;
    onChange: (value: string) => void;
}

const BookingNotes = ({ value, onChange }: Props) => (
    <div>
        <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-base-color text-sm flex items-center gap-1.5">
                <LuFileText size={15} className="text-gray-400" />
                Notes
            </p>
            <span className="text-xs text-gray-400 font-normal">Optional</span>
        </div>
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Any notes for the stylist..."
            rows={3}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-secondary-color resize-none"
        />
    </div>
);

export default memo(BookingNotes);
