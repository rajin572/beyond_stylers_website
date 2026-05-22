"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal, Form, Button } from "antd";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseSelect from "@/components/ui/Form/ReuseSelect";

const topInputStructure = [
    {
        name: "address1",
        type: "text",
        inputType: "normal",
        label: "Address 1",
        placeholder: "Address Line 1",
        labelClassName: "!font-medium !text-base-color",
        inputClassName: "!py-2",
        rules: [{ required: true, message: "Address 1 is required" }],
    },
    {
        name: "address2",
        type: "text",
        inputType: "normal",
        label: "Address 2",
        placeholder: "Address Line 1",
        labelClassName: "!font-medium !text-base-color",
        inputClassName: "!py-2",
        rules: [],
    },
];

const bottomInputStructure = [
    {
        name: "city",
        type: "text",
        inputType: "normal",
        label: "City",
        placeholder: "Type City",
        labelClassName: "!font-medium !text-base-color",
        inputClassName: "!py-2",
        rules: [{ required: true, message: "City is required" }],
    },
    {
        name: "postCode",
        type: "text",
        inputType: "normal",
        label: "Post Code",
        placeholder: "Type Post Code",
        labelClassName: "!font-medium !text-base-color",
        inputClassName: "!py-2",
        rules: [{ required: true, message: "Post code is required" }],
    },
];

const countryOptions = [
    { value: "GB", label: "United Kingdom" },
    { value: "US", label: "United States" },
    { value: "CA", label: "Canada" },
    { value: "AU", label: "Australia" },
    { value: "NG", label: "Nigeria" },
    { value: "GH", label: "Ghana" },
];

const AddNewAddressModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const [form] = Form.useForm();

    const handleFinish = (values: any) => {
        console.log("New Address:", values);
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title="Add Address"
            centered
            width={400}
        >
            <div className="flex flex-col mt-6!  p-1 overflow-y-auto! max-h-[90vh]!">
                <ReusableForm form={form} handleFinish={handleFinish} >
                    {topInputStructure.map((input) => (
                        <ReuseInput
                            key={input.name}
                            name={input.name}
                            type={input.type}
                            inputType={input.inputType}
                            label={input.label}
                            placeholder={input.placeholder}
                            labelClassName={input.labelClassName}
                            inputClassName={input.inputClassName}
                            rules={input.rules as any}
                        />
                    ))}

                    <ReuseSelect
                        name="country"
                        label="Country"
                        placeholder="Select a country"
                        labelClassName="!font-medium !text-base-color"
                        options={countryOptions}
                        rules={[{ required: true, message: "Country is required" }]}
                    />

                    {bottomInputStructure.map((input) => (
                        <ReuseInput
                            key={input.name}
                            name={input.name}
                            type={input.type}
                            inputType={input.inputType}
                            label={input.label}
                            placeholder={input.placeholder}
                            labelClassName={input.labelClassName}
                            inputClassName={input.inputClassName}
                            rules={input.rules as any}
                        />
                    ))}

                    <Button
                        htmlType="submit"
                        className="w-full !bg-gray-900 !text-white !border-none text-lg! !py-5 !rounded-xl !font-semibold mt-2"
                    >
                        Add Address
                    </Button>
                </ReusableForm>
            </div>
        </Modal>
    );
};

export default AddNewAddressModal;
