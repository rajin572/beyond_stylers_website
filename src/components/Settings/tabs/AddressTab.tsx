"use client";

import { useState, useTransition } from "react";
import { HiHomeModern } from "react-icons/hi2";
import { MdOutlineBusinessCenter, MdLocationPin, MdEdit, MdDelete } from "react-icons/md";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Button, Popconfirm } from "antd";
import AddNewAddressModal from "@/components/ui/modal/AddNewAddressModal";
import EditAddressModal from "@/components/ui/modal/EditAddressModal";
import { deleteAddress, setDefaultAddress } from "@/service/ProfileService/ProfileServiceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { IAddress } from "@/types";
import SpinLoader from "@/components/ui/SpinLoader";

const typeIcon = {
    home: HiHomeModern,
    office: MdOutlineBusinessCenter,
    other: MdLocationPin,
};

const AddressTab = ({ addresses }: { addresses: IAddress[] }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<IAddress | null>(null);
    const [isPending, startTransition] = useTransition();

    const handleSetDefault = (id: string) => {
        startTransition(async () => {
            await tryCatchWrapper(
                setDefaultAddress,
                { params: { id } },
                {
                    toastLoadingMessage: "Updating default address...",
                    toastSuccessMessage: "Default address updated!",
                }
            );
        });
    };

    const handleDelete = (id: string) => {
        startTransition(async () => {
            await tryCatchWrapper(
                deleteAddress,
                { params: { id } },
                {
                    toastLoadingMessage: "Deleting address...",
                    toastSuccessMessage: "Address deleted!",
                }
            );
        });
    };

    return (
        <div className="max-w-lg mx-auto flex flex-col gap-7">
            <div className="space-y-3">
                {isPending ? <SpinLoader /> : addresses?.length === 0 ? (
                    <p className="text-center text-gray-400 py-8 text-sm">No addresses saved yet.</p>
                ) : (
                    addresses?.map((address) => {
                        const Icon = typeIcon[address.type] ?? MdLocationPin;
                        return (
                            <div
                                key={address._id}
                                className={`flex items-start justify-between p-4 bg-white rounded-xl border ${address.isDefault ? "border-secondary-color" : "border-neutral-100"} shadow-[0px_1px_3px_rgba(0,0,0,0.06)]`}
                            >
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                    <Icon className="size-5 text-secondary-color/70 mt-0.5 shrink-0" />
                                    <div className="flex flex-col gap-0.5 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="text-sm font-semibold text-base-color capitalize">{address.type}</span>
                                            {address.isDefault && (
                                                <span className="text-xs bg-secondary-color/10 text-secondary-color px-2 py-0.5 rounded-full flex items-center gap-1">
                                                    <IoCheckmarkCircle className="size-3" /> Default
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-sm text-base-color">{address.address}</span>
                                        <span className="text-xs text-[#B2ABBF]">{address.city}, {address.country} {address.postalCode}</span>
                                        {!address.isDefault && (
                                            <button
                                                onClick={() => handleSetDefault(address._id)}
                                                className="text-xs text-secondary-color underline cursor-pointer w-fit mt-1"
                                            >
                                                Set as default
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 shrink-0 ml-3">
                                    <button
                                        onClick={() => setEditingAddress(address)}
                                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                                    >
                                        <MdEdit className="size-4 text-gray-400" />
                                    </button>
                                    <Popconfirm
                                        title="Delete this address?"
                                        description="This action cannot be undone."
                                        onConfirm={() => handleDelete(address._id)}
                                        okText="Delete"
                                        cancelText="Cancel"
                                        okButtonProps={{ danger: true }}
                                    >
                                        <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer">
                                            <MdDelete className="size-4 text-red-400" />
                                        </button>
                                    </Popconfirm>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
            <Button
                onClick={() => setIsAddModalOpen(true)}
                className="w-full bg-secondary-color! text-white! border-none! py-5! rounded-xl! font-semibold! mt-2"
            >
                Add Address
            </Button>

            <AddNewAddressModal
                open={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            {editingAddress && (
                <EditAddressModal
                    address={editingAddress}
                    open={!!editingAddress}
                    onClose={() => setEditingAddress(null)}
                />
            )}
        </div>
    );
};

export default AddressTab;
