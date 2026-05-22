"use client";

import { Modal } from "antd";
import { LuClock, LuPlus } from "react-icons/lu";
import FAQGenerate from "@/components/shared/FAQGenerate";

export type Service = {
    id: string;
    name: string;
    duration: string;
    price: string;
};

export const SERVICE_CATEGORIES = [
    {
        id: "1",
        category: "Braids",
        services: [
            { id: "1-1", name: "Single Braids with extensions", duration: "4h 0m", price: "£180.00" },
            { id: "1-2", name: "Box Braids (Medium)", duration: "3h 30m", price: "£150.00" },
            { id: "1-3", name: "Knotless Braids", duration: "5h 0m", price: "£200.00" },
            { id: "1-4", name: "Cornrow Braids", duration: "2h 0m", price: "£90.00" },
        ],
    },
    {
        id: "2",
        category: "Twists",
        services: [
            { id: "2-1", name: "Senegalese Twists", duration: "4h 0m", price: "£170.00" },
            { id: "2-2", name: "Marley Twists", duration: "3h 0m", price: "£140.00" },
            { id: "2-3", name: "Passion Twists", duration: "3h 30m", price: "£155.00" },
            { id: "2-4", name: "Spring Twists", duration: "2h 30m", price: "£120.00" },
        ],
    },
    {
        id: "3",
        category: "Locs",
        services: [
            { id: "3-1", name: "Starter Locs", duration: "3h 0m", price: "£130.00" },
            { id: "3-2", name: "Loc Retwist", duration: "2h 0m", price: "£85.00" },
            { id: "3-3", name: "Interlocking", duration: "2h 30m", price: "£100.00" },
        ],
    },
];

type Props = {
    open: boolean;
    onClose: () => void;
    onAdd: (service: Service) => void;
    /** IDs of services already selected — they will be hidden from the picker */
    excludeIds: string[];
};

const ExtraServicePicker = ({ open, onClose, onAdd, excludeIds }: Props) => {
    const availableCategories = SERVICE_CATEGORIES.map((cat) => ({
        ...cat,
        services: cat.services.filter((s) => !excludeIds.includes(s.id)),
    })).filter((cat) => cat.services.length > 0);

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title={
                <div>
                    <p className="text-base-color font-bold text-lg">Add Extra Service</p>
                    <p className="text-gray-400 text-sm font-normal mt-0.5">
                        Select an additional service to include.
                    </p>
                </div>
            }
            centered
            className="lg:w-2xl! md:w-xl w-[90%]!"
        >
            <div className="mt-4 max-h-[60vh] overflow-y-auto pr-1">
                {availableCategories.length === 0 ? (
                    <p className="text-center text-gray-400 py-6">All services have been added.</p>
                ) : (
                    <FAQGenerate
                        variant="card"
                        multipleOpen
                        className="flex flex-col gap-3"
                        accordionsData={availableCategories.map((cat) => ({
                            title: cat.category,
                            content: (
                                <div className="flex flex-col divide-y divide-gray-100 gap-2 p-2">
                                    {cat.services.map((s) => (
                                        <div
                                            key={s.id}
                                            className="flex items-center justify-between px-4 py-3 bg-[#F5F5F5] rounded-lg"
                                        >
                                            <div className="flex flex-col gap-1">
                                                <p className="font-semibold text-base-color text-sm">{s.name}</p>
                                                <div className="flex items-center gap-1 text-gray-500">
                                                    <LuClock size={13} />
                                                    <span className="text-xs">{s.duration}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="font-semibold text-base-color text-sm">{s.price}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => onAdd(s)}
                                                    className="flex items-center gap-1 bg-secondary-color text-white text-sm font-semibold px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                                                >
                                                    <LuPlus size={14} />
                                                    Add
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ),
                        }))}
                    />
                )}
            </div>
        </Modal>
    );
};

export default ExtraServicePicker;
