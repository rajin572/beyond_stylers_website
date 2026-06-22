"use client";
import { Form } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdPassword } from "react-icons/md";
import { TbLockFilled } from "react-icons/tb";
import { FaArrowLeftLong } from "react-icons/fa6";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import GradientCard from "@/components/shared/GradientCard";
import { changePassword } from "@/service/AuthService/AuthServiceAPi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import Cookies from "js-cookie";

interface UpdatePasswordValues {
    password: string;
    confirmPassword: string;
}

const UpdatePassword = () => {
    const [form] = Form.useForm();
    const router = useRouter();

    const onFinish = async (values: UpdatePasswordValues) => {
        const res = await tryCatchWrapper(
            changePassword,
            {
                body: {
                    newPassword: values.password,
                    confirmPassword: values.confirmPassword,
                }
            },
            {
                toastLoadingMessage: "wait a moment...",
                toastSuccessMessage: "Password changed successfully!",
            }
        );
        if (res?.success) {
            Cookies.remove("bsw_forget_token");
            Cookies.remove("bsw_access_token");
            Cookies.remove("bsw_signup_token");
            form.resetFields();
            router.push("/forgot-password/password-reset-success");
        }
    };

    return (
        <GradientCard
            from="#99FDFF80"
            to="#D1B3FF80"
            className="min-h-screen flex items-center justify-center w-full!"
            withContainer={false}
        >
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 relative z-10 max-w-sm sm:max-w-md lg:max-w-lg">
                <div className="flex flex-col gap-5 sm:gap-6 lg:gap-8">
                    {/* Header */}
                    <div className="flex flex-col items-center gap-2 sm:gap-3 text-center">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-secondary-color/10 flex items-center justify-center">
                            <TbLockFilled className="size-5 sm:size-6 lg:size-7 text-secondary-color" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color">
                                Set new password
                            </h1>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-500 mt-2">
                                Your new password must be different to previously used passwords.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <ReusableForm form={form} handleFinish={onFinish}>
                        <div>
                            <ReuseInput
                                inputType="password"
                                name="password"
                                label="Password"
                                placeholder="••••••••"
                                prefix={<MdPassword size={18} />}
                                rules={[
                                    { required: true, message: "Password is required" },
                                    { min: 8, message: "Password must be at least 8 characters" },
                                    { pattern: /[A-Z]/, message: "Password must contain at least one uppercase letter" },
                                    { pattern: /[a-z]/, message: "Password must contain at least one lowercase letter" },
                                    { pattern: /[0-9]/, message: "Password must contain at least one number" },
                                    { pattern: /[^A-Za-z0-9]/, message: "Password must contain at least one special character" },
                                ]}
                            />
                            <p className="text-xs sm:text-sm text-gray-500 -mt-4 mb-4">
                                Must be at least 8 characters.
                            </p>
                        </div>
                        <ReuseInput
                            inputType="password"
                            name="confirmPassword"
                            label="Confirm password"
                            placeholder="••••••••"
                            prefix={<MdPassword size={18} />}
                            rules={[
                                { required: true, message: "Please confirm your password" },
                                () => ({
                                    validator(_: unknown, value: string) {
                                        if (!value || form.getFieldValue("password") === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error("Passwords don't match"));
                                    },
                                }),
                            ]}
                        />
                        <ReuseButton htmlType="submit" variant="secondary" className="w-full mt-2">
                            Reset password
                        </ReuseButton>
                    </ReusableForm>

                    {/* Back */}
                    <Link
                        href="/sign-in"
                        className="flex items-center justify-center gap-2 text-xs sm:text-sm lg:text-base text-gray-500 hover:text-base-color transition-colors"
                    >
                        <FaArrowLeftLong className="size-3 sm:size-3.5" />
                        Back to log in
                    </Link>
                </div>
            </div>
        </GradientCard>
    );
};

export default UpdatePassword;
