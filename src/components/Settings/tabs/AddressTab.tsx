"use client";

import { useState } from "react";
import { HiHomeModern } from "react-icons/hi2";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Button } from "antd";
import AddNewAddressModal from "@/components/ui/modal/AddNewAddressModal";

const addresses = [
    { id: 1, line1: "13 Grove Park Road", line2: "Lewisham", postcode: "SE13 5AU" },
    { id: 2, line1: "Flat 42", line2: "325 Doverwen Street, Camberwell", postcode: "SE5 7BT" },
    { id: 3, line1: "13 Woodmarch Road", line2: "Lewisham", postcode: "SE13 2DP" },
];

const AddressTab = () => {
    const [selectedAddress, setSelectedAddress] = useState(addresses[0].id);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="max-w-lg mx-auto flex flex-col gap-3">
            {addresses.map((address) => (
                <div
                    key={address.id}
                    onClick={() => setSelectedAddress(address.id)}
                    className={`flex items-center justify-between p-4 bg-white rounded-xl ${selectedAddress === address.id ? "border border-secondary-color" : "border border-neutral-100"} shadow-[0px_1px_3px_rgba(0,0,0,0.06)] cursor-pointer hover:border-secondary-color/40 transition-colors`}
                >
                    <div className="flex items-start gap-3">
                        <HiHomeModern className="size-6 text-secondary-color/50 mt-0.5 flex-shrink-0" />
                        <div className="flex flex-col">
                            <span className="text-sm lg:text-base font-semibold text-base-color">{address.line1}</span>
                            <span className="text-xs lg:text-sm text-[#B2ABBF]">{address.line2}</span>
                            <span className="text-xs lg:text-sm text-[#B2ABBF]">{address.postcode}</span>
                        </div>
                    </div>
                    {selectedAddress === address.id && (
                        <IoCheckmarkCircle className="size-5 text-emerald-500 flex-shrink-0" />
                    )}
                </div>
            ))}

            <Button
                onClick={() => setIsModalOpen(true)}
                className="w-full !bg-secondary-color !text-white !border-none !py-5 !rounded-xl !font-semibold mt-2"
            >
                Add Address
            </Button>

            <AddNewAddressModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default AddressTab;
