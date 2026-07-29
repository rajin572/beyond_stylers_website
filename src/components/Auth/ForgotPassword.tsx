"use client";
import { Form } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdOutlineEmail } from "react-icons/md";
import { TbMailFilled } from "react-icons/tb";
import { FaArrowLeftLong } from "react-icons/fa6";
import Cookies from "js-cookie";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import GradientCard from "@/components/shared/GradientCard";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { forgetPassword } from "@/service/AuthService/AuthServiceAPi";

interface ForgotPasswordValues {
    email: string;
}

const ForgotPassword = () => {
    const [form] = Form.useForm();
    const router = useRouter();

    const onFinish = async (values: ForgotPasswordValues) => {
        Cookies.set("bsw_forgetEmail", JSON.stringify(values.email), {
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });

        const res = await tryCatchWrapper(
            forgetPassword,
            { body: values },
            {
                toastLoadingMessage: "wait a moment...",
                toastSuccessMessage: "OTP sent To your email!",
            }
        );
        if (res?.success) {
            Cookies.remove("bsw_signup_token");
            Cookies.remove("bsw_access_token");
            Cookies.remove("bsw_forgot_otp_match_token");
            form.resetFields();
            router.push("/forgot-password/otp-verify");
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
                            <TbMailFilled className="size-5 sm:size-6 lg:size-7 text-secondary-color" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color">
                                Forgot password?
                            </h1>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-500 mt-2">
                                No worries, we&apos;ll send you reset instructions.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <ReusableForm form={form} handleFinish={onFinish}>
                        <ReuseInput
                            name="email"
                            label="Email"
                            placeholder="Enter your email"
                            prefix={<MdOutlineEmail size={18} />}
                            rules={[
                                { required: true, message: "Email is required" },
                                { type: "email", message: "Invalid email address" },
                            ]}
                        />
                        <ReuseButton htmlType="submit" variant="secondary" className="w-full">
                            Reset password
                        </ReuseButton>
                    </ReusableForm>

                    {/* Footer */}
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

export default ForgotPassword;
