"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal, Form, Button } from "antd";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseSelect from "@/components/ui/Form/ReuseSelect";
import { updateAddress } from "@/service/ProfileService/ProfileServiceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { useEffect, useTransition } from "react";
import { IAddress } from "@/types";

const typeOptions = [
    { value: "home", label: "Home" },
    { value: "office", label: "Office" },
    { value: "other", label: "Other" },
];

const countryOptions = [
    { value: "United Kingdom", label: "United Kingdom" },
    { value: "England", label: "England" },
];

interface Props {
    address: IAddress;
    open: boolean;
    onClose: () => void;
}

const EditAddressModal = ({ address, open, onClose }: Props) => {
    const [form] = Form.useForm();
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        if (open) {
            form.setFieldsValue({
                type: address.type,
                address: address.address,
                country: address.country,
                city: address.city,
                postalCode: address.postalCode,
            });
        }
    }, [open, address, form]);

    const handleFinish = (values: any) => {
        startTransition(async () => {
            const res = await tryCatchWrapper(
                updateAddress,
                {
                    body: {
                        type: values.type,
                        address: values.address,
                        country: values.country,
                        city: values.city,
                        postalCode: values.postalCode,
                    },
                    params: { id: address._id },
                },
                {
                    toastLoadingMessage: "Updating address...",
                    toastSuccessMessage: "Address updated successfully!",
                }
            );
            if (res?.success) {
                onClose();
            }
        });
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title="Edit Address"
            centered
            width={400}
        >
            <div className="flex flex-col mt-6! p-1 overflow-y-auto max-h-[90vh]">
                <ReusableForm form={form} handleFinish={handleFinish}>
                    <ReuseSelect
                        name="type"
                        label="Address Type"
                        placeholder="Select type"
                        labelClassName="!font-medium !text-base-color"
                        options={typeOptions}
                        rules={[{ required: true, message: "Address type is required" }]}
                    />
                    <ReuseInput
                        name="address"
                        label="Address"
                        placeholder="House/Flat, Road, Area"
                        labelClassName="!font-medium !text-base-color"
                        inputClassName="!py-2"
                        rules={[{ required: true, message: "Address is required" }]}
                    />
                    <ReuseSelect
                        name="country"
                        label="Country"
                        placeholder="Select a country"
                        labelClassName="!font-medium !text-base-color"
                        options={countryOptions}
                        rules={[{ required: true, message: "Country is required" }]}
                    />
                    <ReuseInput
                        name="city"
                        label="City"
                        placeholder="Enter city"
                        labelClassName="!font-medium !text-base-color"
                        inputClassName="!py-2"
                        rules={[{ required: true, message: "City is required" }]}
                    />
                    <ReuseInput
                        name="postalCode"
                        label="Postal Code"
                        placeholder="Enter postal code"
                        labelClassName="!font-medium !text-base-color"
                        inputClassName="!py-2"
                        rules={[{ required: true, message: "Postal code is required" }]}
                    />
                    <Button
                        htmlType="submit"
                        loading={isPending}
                        className="w-full bg-secondary-color! text-white! border-none! text-lg! py-5! rounded-xl! font-semibold! mt-2"
                    >
                        Save Changes
                    </Button>
                </ReusableForm>
            </div>
        </Modal>
    );
};

export default EditAddressModal;
