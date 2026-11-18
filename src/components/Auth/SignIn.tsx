"use client";
import { Form } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import Image from "next/image";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import GradientCard from "@/components/shared/GradientCard";
import { AllImages } from "../../../public/assets/AllImages";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { loginUser } from "@/service/AuthService/AuthServiceAPi";
import Cookies from "js-cookie";

interface SignInValues {
    email: string;
    password: string;
}

const SignIn = () => {
    const [form] = Form.useForm();
    const router = useRouter();

    const onFinish = async (values: SignInValues) => {
        const res = await tryCatchWrapper(
            loginUser,
            { body: values },
            {
                toastLoadingMessage: "Signing in...",
                toastSuccessMessage: "Signed in successfully!",
            }
        );
        if (res?.success) {
            Cookies.remove("bsw_forget_token");
            Cookies.remove("bsw_forgot_otp_match_token");
            Cookies.remove("bsw_signup_token");
            router.push("/");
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
                    <div className="flex flex-col items-center gap-2 sm:gap-3">
                        <Image
                            src={AllImages.logoXl}
                            alt="Beyond Styles"
                            className="w-40 sm:w-60 lg:w-80 h-auto mb-4"
                            priority
                            fetchPriority="high"
                        />
                        <div className="text-center">
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color">
                                Log in to your account
                            </h1>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-500 mt-2">
                                Welcome back! Please enter your details.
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
                        <ReuseInput
                            inputType="password"
                            name="password"
                            label="Password"
                            placeholder="••••••••"
                            prefix={<MdPassword size={18} />}
                            rules={[{ required: true, message: "Password is required" }]}
                        />

                        <div className="flex items-center justify-between -mt-2 mb-4">
                            <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 cursor-pointer">
                                <input type="checkbox" className="accent-secondary-color" />
                                Remember Password
                            </label>
                            <Link
                                href="/forgot-password"
                                className="text-xs sm:text-sm text-secondary-color font-semibold"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <ReuseButton htmlType="submit" variant="secondary" className="w-full">
                            Sign In
                        </ReuseButton>
                    </ReusableForm>

                    {/* Footer */}
                    <p className="text-center text-xs sm:text-sm lg:text-base text-gray-500">
                        Don&apos;t have an account?{" "}
                        <Link href="/join/client" className="text-secondary-color font-semibold">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </GradientCard>
    );
};

export default SignIn;
