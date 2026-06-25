"use client";

import { memo } from "react";
import { LuMapPin, LuPlus, LuCheck } from "react-icons/lu";
import { IAddress } from "@/types";

interface Props {
    addresses: IAddress[];
    selectedId: string;
    onSelect: (id: string) => void;
    onAddNew: () => void;
}

const BookingAddressPicker = ({ addresses, selectedId, onSelect, onAddNew }: Props) => (
    <div>
        <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-base-color text-sm flex items-center gap-1.5">
                <LuMapPin size={15} className="text-gray-400" />
                Your Location
            </p>
            <button
                type="button"
                onClick={onAddNew}
                className="flex items-center gap-1 text-secondary-color text-xs font-semibold cursor-pointer hover:underline"
            >
                <LuPlus size={13} /> Add new
            </button>
        </div>

        {addresses.length === 0 ? (
            <p className="text-xs text-gray-400">No saved addresses. Add one to continue.</p>
        ) : (
            <div className="flex flex-col gap-2">
                {addresses.map((addr) => {
                    const active = addr._id === selectedId;
                    return (
                        <button
                            key={addr._id}
                            type="button"
                            onClick={() => onSelect(addr._id)}
                            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${active
                                ? "border-secondary-color bg-secondary-color/10"
                                : "border-gray-200 hover:border-gray-300"
                                }`}
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-semibold capitalize text-base-color">
                                            {addr.type}
                                        </span>
                                        {addr.isDefault && (
                                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-base-color text-white">
                                                Default
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-0.5 wrap-break-word">
                                        {addr.address}, {addr.city}, {addr.country} {addr.postalCode}
                                    </p>
                                </div>
                                {active && (
                                    <LuCheck size={16} className="text-secondary-color shrink-0 mt-0.5" />
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>
        )}
    </div>
);

export default memo(BookingAddressPicker);
