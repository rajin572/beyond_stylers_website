"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TbMailFilled } from "react-icons/tb";
import { FaArrowLeftLong } from "react-icons/fa6";
import Cookies from "js-cookie";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import GradientCard from "@/components/shared/GradientCard";
import OTPInput from "react-otp-input";
import { useState } from "react";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { forgetPasswordOtp, resendOtp } from "@/service/AuthService/AuthServiceAPi";

const OTPVerify = () => {
    const router = useRouter();
    const [otp, setOtp] = useState("");

    const rawEmail = Cookies.get("bsw_forgetEmail");
    const forgottenEmail: string = rawEmail ? JSON.parse(rawEmail) : "";

    const handleForgetOtpVerify = async () => {
        const res = await tryCatchWrapper(
            forgetPasswordOtp,
            { body: { otp } },
            {
                toastLoadingMessage: "Verifying...",
                toastSuccessMessage: "Verified successfully!",
            }
        );
        if (res?.success) {
            Cookies.remove("bsw_forget_token");
            Cookies.remove("bsw_access_token");
            Cookies.remove("bsw_signup_token");
            router.push("/forgot-password/update-password");
        }
    };

    const handleResendOtp = async () => {
        await tryCatchWrapper(
            resendOtp,
            { body: { purpose: "forget-password" } },
            {
                toastLoadingMessage: "wait a moment...",
                toastSuccessMessage: "OTP sent successfully!",
            }
        );
    };

    return (
        <GradientCard
            from="#99FDFF80"
            to="#D1B3FF80"
            className="min-h-screen flex items-center justify-center w-full!"
            withContainer={false}
        >
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 relative z-10 max-w-sm sm:max-w-md lg:max-w-lg">
                <div className="flex flex-col items-center gap-5 sm:gap-6 lg:gap-8 text-center">
                    {/* Header */}
                    <div className="flex flex-col items-center gap-2 sm:gap-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-secondary-color/10 flex items-center justify-center">
                            <TbMailFilled className="size-5 sm:size-6 lg:size-7 text-secondary-color" />
                        </div>
                        <div>
                            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color">
                                Check your email
                            </h1>
                            <p className="text-xs sm:text-sm lg:text-base text-gray-500 mt-1">
                                We sent a password reset link to{" "}
                                <span className="font-semibold text-base-color">{forgottenEmail}</span>
                            </p>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-500 mt-2">
                                Please remember to check your ‘junk’ or ‘spam’ folder if you don’t see it in your inbox.
                            </p>
                        </div>
                    </div>

                    {/* Action */}
                    {/* OTP Input */}
                    <OTPInput
                        value={otp}
                        onChange={setOtp}
                        numInputs={6}
                        renderInput={(props) => <input {...props} required />}
                        inputStyle="!w-9 !h-11 sm:!w-12 sm:!h-14 lg:!w-14 lg:!h-16 text-base sm:text-xl lg:text-2xl font-semibold !bg-primary-color border !border-base-color/30 rounded-lg mx-1 sm:mx-1.5 !text-base-color focus:!border-secondary-color outline-none"
                    />

                    {/* Verify Button */}
                    <ReuseButton
                        variant="secondary"
                        className="w-full"
                        onClick={handleForgetOtpVerify}
                        disabled={otp.length < 6}
                    >
                        Verify OTP
                    </ReuseButton>

                    {/* Resend */}
                    <p className="text-xs sm:text-sm lg:text-base text-gray-500">
                        Didn&apos;t receive the email?{" "}
                        <span
                            onClick={handleResendOtp}
                            className="text-secondary-color font-semibold cursor-pointer hover:underline"
                        >
                            Click to resend
                        </span>
                    </p>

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

export default OTPVerify;
