"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import { Button, Form, FormInstance } from "antd";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { changeUserPassword } from "@/service/AuthService/AuthServiceAPi";

const inputStructure = [
    {
        name: "currentPassword",
        type: "password",
        inputType: "password",
        label: "Current password",
        placeholder: "Enter your current password",
        labelClassName: "!font-medium",
        inputClassName: "!py-2",
        rules: [{ required: true, message: "Current password is required" }],
        showPasswordToggle: true,
    },
    {
        name: "newPassword",
        type: "password",
        inputType: "password",
        label: "New password",
        placeholder: "Enter your new password",
        labelClassName: "!font-medium",
        inputClassName: "!py-2",
        rules: [
            { required: true, message: "Password is required" },
            { min: 8, message: "Password must be at least 8 characters" },
            { pattern: /[A-Z]/, message: "Password must contain at least one uppercase letter" },
            { pattern: /[a-z]/, message: "Password must contain at least one lowercase letter" },
            { pattern: /[0-9]/, message: "Password must contain at least one number" },
            { pattern: /[^A-Za-z0-9]/, message: "Password must contain at least one special character" },
        ],
        showPasswordToggle: true,
    },
    {
        name: "confirmNewPassword",
        type: "password",
        inputType: "password",
        label: "Confirm New password",
        placeholder: "Enter your new password again",
        labelClassName: "!font-medium",
        inputClassName: "!py-2",
        rules: [
            { required: true, message: "Confirm Password is required" },
            ({
                getFieldValue,
            }: {
                getFieldValue: FormInstance["getFieldValue"];
            }) => ({
                validator(_: unknown, value: string) {
                    if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                    }
                    return Promise.reject(new Error("Password does not match!"));
                },
            }),
        ],
        showPasswordToggle: true,
    },
];

const ChangePasswordTab = () => {
    const [form] = Form.useForm();

    const handleFinish = async (values: any) => {
        const res = await tryCatchWrapper(
            changeUserPassword,
            {
                body: {
                    oldPassword: values.currentPassword,
                    newPassword: values.newPassword,
                },
            },
            {
                toastLoadingMessage: "Changing password...",
                toastSuccessMessage: "Password changed successfully!",
                toastErrorMessage: "Something went wrong! Please try again.",
            }
        );

        if (res?.success) {
            form.resetFields();
        }
    };

    return (
        <div className="max-w-xl mx-auto">
            <ReusableForm form={form} handleFinish={handleFinish}>
                {inputStructure.map((input) => (
                    <ReuseInput
                        key={input.name}
                        name={input.name}
                        type={input.type}
                        inputType={input.inputType}
                        label={input.label}
                        placeholder={input.placeholder}
                        rules={input.rules as any}
                    />
                ))}
                <Button
                    htmlType="submit"
                    className="w-full !bg-secondary-color !text-white !border-none !py-5 !rounded-xl !font-semibold mt-2"
                >
                    Change Password
                </Button>
            </ReusableForm>
        </div>
    );
};

export default ChangePasswordTab;
