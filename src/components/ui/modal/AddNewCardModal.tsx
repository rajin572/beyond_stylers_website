"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal, Form, Button, Input, Typography } from "antd";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseSelect from "@/components/ui/Form/ReuseSelect";

const topInputStructure = [
    {
        name: "cardNumber",
        type: "text",
        inputType: "normal",
        label: "Card Number",
        placeholder: "Address Line 1",
        labelClassName: "!font-medium !text-base-color",
        inputClassName: "!py-2",
        rules: [{ required: true, message: "Card number is required" }],
    },
];


const bottomInputStructure = [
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

const AddNewCardModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const [form] = Form.useForm();

    const handleFinish = (values: any) => {
        console.log("New Card:", values);
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title="Add Card"
            centered
            width={400}
        >            <div className="flex flex-col mt-6!  p-1 overflow-y-auto! max-h-[90vh]!">

                <ReusableForm form={form} handleFinish={handleFinish} className="pt-2">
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

                    <div className="grid grid-cols-2 gap-4">
                        {/* CVV — max 3 digits */}
                        <div>
                            <Typography.Title level={5} className="!text-base-color !font-medium !mb-2">
                                CVV
                            </Typography.Title>
                            <Form.Item
                                name="cvv"
                                rules={[{ required: true, message: "CVV is required" }]}
                                getValueFromEvent={(e) => e.target.value.replace(/\D/g, "").slice(0, 3)}
                            >
                                <Input
                                    maxLength={3}
                                    placeholder="CVV"
                                    className="!py-2 !px-4 !text-base !bg-white border !border-[#EFEFEF] !ring-0 !text-base-color rounded-lg placeholder:text-base-color/50!"
                                />
                            </Form.Item>
                        </div>

                        {/* MM/YY with Stripe-like auto slash */}
                        <div>
                            <Typography.Title level={5} className="!text-base-color !font-medium !mb-2">
                                MM/YY
                            </Typography.Title>
                            <Form.Item
                                name="mmyy"
                                rules={[{ required: true, message: "Expiry date is required" }]}
                                getValueFromEvent={(e) => {
                                    const raw = e.target.value;
                                    const digits = raw.replace(/\D/g, "").slice(0, 4);

                                    if (digits.length === 0) return "";
                                    if (digits.length === 1) return digits;

                                    const month = parseInt(digits.slice(0, 2));

                                    // month > 12: first digit = month, second digit starts year (e.g. "13" → "1/3")
                                    if (month > 12) {
                                        return `${digits[0]}/${digits.slice(1, 3)}`;
                                    }

                                    // user deleted the slash — don't re-add it
                                    if (digits.length === 2 && !raw.includes("/")) {
                                        return digits;
                                    }

                                    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
                                }}
                            >
                                <Input
                                    maxLength={5}
                                    placeholder="MM/YY"
                                    className="!py-2 !px-4 !text-base shadow-[0px_1px_2px_0px_rgba(16,24,40,0.1)]! outline-1! outline-offset-[-1px]! outline-gray-300! !bg-white border !border-[#EFEFEF] outline-none !ring-0 !text-base-color rounded-lg placeholder:text-base-color/50!"
                                />
                            </Form.Item>
                        </div>
                    </div>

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
                        className="w-full !bg-gray-900 !text-white !border-none !py-5 !rounded-xl !font-semibold mt-2"
                    >
                        Add Card
                    </Button>
                </ReusableForm>
            </div>
        </Modal>
    );
};

export default AddNewCardModal;
