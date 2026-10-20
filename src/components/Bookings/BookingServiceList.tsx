"use client";

import { memo } from "react";
import { LuPlus, LuX } from "react-icons/lu";
import { IService } from "@/types";

interface Props {
    services: IService[]; // chosen services, primary first
    primaryServiceId: string;
    canAddExtra: boolean;
    onRemove: (serviceId: string) => void;
    onAddExtra: () => void;
    // Tag above the services, e.g. "30% deposit to book".
    paymentTag?: string;
}

const BookingServiceList = ({
    services,
    primaryServiceId,
    canAddExtra,
    onRemove,
    onAddExtra,
    paymentTag,
}: Props) => (
    <div className="space-y-3">
        {paymentTag ? (
            <p className="text-right text-xs font-medium text-secondary-color">{paymentTag}</p>
        ) : null}
        <div className="space-y-2">
            {services?.map((s) => (
                <div
                    key={s?._id}
                    className="flex items-start justify-between p-3 bg-secondary-color/10 border border-secondary-color rounded-md"
                >
                    <div className="space-y-1">
                        <h3 className="text-sm lg:text-base font-medium">{s?.serviceName}</h3>
                        <p className="text-xs text-gray-500">{s?.duration}</p>
                        <p className="text-sm font-bold">£{s?.price?.toFixed(2) ?? "0.00"}</p>
                    </div>
                    {s?._id !== primaryServiceId && (
                        <button
                            type="button"
                            onClick={() => onRemove(s?._id)}
                            className="text-gray-400 hover:text-red-500 transition-colors mt-0.5 cursor-pointer"
                        >
                            <LuX size={16} />
                        </button>
                    )}
                </div>
            ))}
        </div>

        {canAddExtra && (
            <button
                type="button"
                onClick={onAddExtra}
                className="flex items-center gap-1.5 bg-base-color text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
            >
                <LuPlus size={15} />
                Add Extra Service
            </button>
        )}
    </div>
);

export default memo(BookingServiceList);
