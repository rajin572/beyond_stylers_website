"use client";

import { memo } from "react";
import { Calendar } from "antd";
import type { CalendarProps } from "antd";
import { Dayjs } from "dayjs";

interface Props {
    selectedDate: Dayjs;
    onDateChange: (date: Dayjs) => void;
    startTime: string | null;
    onSelectTime: (time: string) => void;
    slots: string[];
    totalDuration: number;
    disabledDate: CalendarProps<Dayjs>["disabledDate"];
}

const BookingDateTimePicker = ({
    selectedDate,
    onDateChange,
    startTime,
    onSelectTime,
    slots,
    totalDuration,
    disabledDate,
}: Props) => (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-bold text-base-color mb-4">Pick a Date &amp; Time</h2>

        <Calendar
            fullscreen={false}
            disabledDate={disabledDate}
            value={selectedDate}
            onSelect={onDateChange}
            className="rounded-xl border border-gray-100"
        />

        <div className="mt-5">
            <p className="text-sm font-semibold text-base-color mb-3">
                Available Times{" "}
                <span className="text-gray-400 font-normal">({totalDuration} min appointment)</span>
            </p>
            {slots.length === 0 ? (
                <p className="text-sm text-gray-400">
                    No available slots for this day. Please select another date.
                </p>
            ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-52 overflow-y-auto pr-1">
                    {slots.map((slot) => (
                        <button
                            key={slot}
                            type="button"
                            onClick={() => onSelectTime(slot)}
                            className={`text-sm font-medium py-2 rounded-lg border transition-colors cursor-pointer ${startTime === slot
                                ? "bg-base-color text-white border-base-color"
                                : "bg-gray-50 text-base-color border-gray-200 hover:border-base-color"
                                }`}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            )}
        </div>
    </div>
);

export default memo(BookingDateTimePicker);
