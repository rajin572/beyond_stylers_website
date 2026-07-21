"use client";

import { memo, useMemo } from "react";
import { Modal } from "antd";
import { LuClock, LuPlus, LuCheck } from "react-icons/lu";
import FAQGenerate from "@/components/shared/FAQGenerate";
import { IService } from "@/types";

interface Props {
    open: boolean;
    onClose: () => void;
    services: IService[];
    selectedIds: string[];
    onToggle: (serviceId: string) => void;
}

const BookingExtraServicesModal = ({ open, onClose, services, selectedIds, onToggle }: Props) => {
    // O(1) membership checks instead of Array.includes (O(n)) per row
    const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

    // Group by category name once per services change
    const grouped = useMemo(
        () =>
            services.reduce<Record<string, IService[]>>((acc, s) => {
                const cat = s?.categoryId?.categoryName ?? "Other";
                (acc[cat] ??= []).push(s);
                return acc;
            }, {}),
        [services]
    );

    const accordionsData = Object.entries(grouped).map(([category, items]) => ({
        title: category,
        content: (
            <div className="flex flex-col divide-y divide-gray-100 gap-2 p-2">
                {items.map((s) => {
                    const added = selectedSet.has(s._id);
                    return (
                        <div
                            key={s._id}
                            className="flex items-center justify-between px-4 py-3 bg-[#F5F5F5] rounded-lg"
                        >
                            <div className="flex flex-col gap-1">
                                <p className="font-semibold text-base-color text-sm">{s.serviceName}</p>
                                <div className="flex items-center gap-1 text-gray-500">
                                    <LuClock size={13} />
                                    <span className="text-xs">{s.duration}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-semibold text-base-color text-sm">£{s?.price?.toFixed(2) ?? "0.00"}</span>
                                <button
                                    type="button"
                                    onClick={() => onToggle(s._id)}
                                    className={`flex items-center gap-1 text-sm font-semibold px-3 py-1.5 rounded-lg transition-opacity cursor-pointer ${added
                                        ? "bg-base-color text-white hover:opacity-90"
                                        : "bg-secondary-color text-white hover:opacity-90"
                                        }`}
                                >
                                    {added ? <LuCheck size={14} /> : <LuPlus size={14} />}
                                    {added ? "Added" : "Add"}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        ),
    }));

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title={
                <div>
                    <p className="text-base-color font-bold text-lg">Add Extra Service</p>
                    <p className="text-gray-400 text-sm font-normal mt-0.5">
                        Select additional services to include.
                    </p>
                </div>
            }
            centered
            className="lg:w-2xl! md:w-xl w-[90%]!"
        >
            <div className="mt-4 max-h-[60vh] overflow-y-auto pr-1">
                {services.length === 0 ? (
                    <p className="text-center text-gray-400 py-6">No other services available.</p>
                ) : (
                    <FAQGenerate
                        variant="card"
                        multipleOpen
                        className="flex flex-col gap-3"
                        accordionsData={accordionsData}
                    />
                )}
            </div>
        </Modal>
    );
};

export default memo(BookingExtraServicesModal);
