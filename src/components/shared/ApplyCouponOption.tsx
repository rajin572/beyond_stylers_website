"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Checkbox, Form } from "antd";
import ReuseInput from "../ui/Form/ReuseInput";
import ReuseButton from "../ui/Button/ReuseButton";
import React from "react";

const inputStructure = [
    {
        name: "code",
        inputType: "normal",
        placeholder: "Enter cupon code",
        labelClassName: "!font-medium",
        inputClassName: "!py-2",
        rules: [{ required: true, message: "Cupon code is required" }],
        showPasswordToggle: true,
    },

];

const ApplyCouponOption = ({ successStatus, setSuccessStatus }: { successStatus: any, setSuccessStatus: React.Dispatch<React.SetStateAction<any>> }) => {
    const [form] = Form.useForm();
    const isCoupon = Form.useWatch("isCoupon", form);

    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!isCoupon) {
            setError(null);
            form.resetFields();
        }
    }, [form, isCoupon]);

    const handleApply = async () => {
        try {
            const values = await form.validateFields(["code"]);
            setIsLoading(true);
            const data = { code: values.code };
            console.log(data);
            setIsLoading(false);
            setSuccessStatus(true);
        } catch {
            // validation failed, do nothing
        }
    };

    return (
        <div className="">
            <Form form={form}>
                <Form.Item
                    name="isCoupon"
                    valuePropName="checked"
                >
                    <Checkbox>
                        <div>
                            <p className="text-base font-semibold">
                                Have you any cupon code? Apply it.
                            </p>
                        </div>
                    </Checkbox>
                </Form.Item>
                {isCoupon && (
                    <div>
                        <div className={`flex gap-2 items-start -mt-4`}>
                            {inputStructure?.map((input, index) => (
                                <ReuseInput
                                    key={index}
                                    name={input.name}
                                    Typolevel={5}
                                    inputType={input.inputType}
                                    placeholder={input.placeholder}
                                    labelClassName={input.labelClassName}
                                    inputClassName={input.inputClassName}
                                    rules={input.rules}
                                    wrapperClassName="max-w-[250px]"
                                />
                            ))}
                            <ReuseButton
                                htmlType="button"
                                onClick={handleApply}
                                variant="secondary"
                                className="w-fit text-base! !py-5 px-4! bg-secondary-color! text-white!"
                            >
                                {isLoading ? "Applying..." : "Apply"}
                            </ReuseButton>
                        </div>
                        {error && <p className="text-red-500 -mt-4">{error}</p>}
                        {successStatus && <p className="text-green-500 -mt-4">Coupon applied successfully!</p>}
                    </div>
                )}
            </Form>
        </div>
    );
};

export default ApplyCouponOption;
