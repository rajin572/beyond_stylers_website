"use client";

import { useState } from "react";
import { LuCreditCard } from "react-icons/lu";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Button } from "antd";
import AddNewCardModal from "@/components/ui/modal/AddNewCardModal";

const cards = [
    { id: 1, last4: "4242", expiry: "11/24" },
    { id: 2, last4: "4242", expiry: "11/24" },
    { id: 3, last4: "4242", expiry: "11/24" },
    { id: 4, last4: "4242", expiry: "11/24" },
];

const PaymentMethodTab = () => {
    const [selectedCard, setSelectedCard] = useState(cards[0].id);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="max-w-lg mx-auto flex flex-col gap-3">
            {cards.map((card) => (
                <div
                    key={card.id}
                    onClick={() => setSelectedCard(card.id)}
                    className={`flex items-center justify-between p-4 bg-white rounded-xl ${selectedCard === card.id ? "border border-secondary-color" : "border border-neutral-100"} shadow-[0px_1px_3px_rgba(0,0,0,0.06)] cursor-pointer hover:border-secondary-color/40 transition-colors`}
                >
                    <div className="flex items-center gap-3">
                        <LuCreditCard className="size-5 text-gray-400 flex-shrink-0" />
                        <span className="text-sm font-medium text-gray-800">
                            •••• {card.last4}
                            <span className="ml-3 text-gray-400">{card.expiry}</span>
                        </span>
                    </div>
                    {selectedCard === card.id && (
                        <IoCheckmarkCircle className="size-5 text-emerald-500 flex-shrink-0" />
                    )}
                </div>
            ))}

            <Button
                onClick={() => setIsModalOpen(true)}
                className="w-full !bg-secondary-color !text-white !border-none !py-5 !rounded-xl !font-semibold mt-2"
            >
                Add Card
            </Button>

            <AddNewCardModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default PaymentMethodTab;
