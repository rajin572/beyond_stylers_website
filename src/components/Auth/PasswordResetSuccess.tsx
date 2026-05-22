"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TbCircleCheckFilled } from "react-icons/tb";
import { FaArrowLeftLong } from "react-icons/fa6";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import GradientCard from "@/components/shared/GradientCard";

const PasswordResetSuccess = () => {
    const router = useRouter();

    return (
        <GradientCard
            from="#99FDFF80"
            to="#D1B3FF80"
            className="min-h-screen flex items-center justify-center w-full!"
            withContainer={false}
        >
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 relative z-10 max-w-sm sm:max-w-md lg:max-w-lg">
                <div className="flex flex-col items-center gap-5 sm:gap-6 lg:gap-8 text-center">
                    {/* Icon */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-green-100 flex items-center justify-center">
                        <TbCircleCheckFilled className="size-6 sm:size-7 lg:size-8 text-green-500" />
                    </div>

                    {/* Text */}
                    <div>
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color">
                            Password reset
                        </h1>
                        <p className="text-base sm:text-lg lg:text-xl text-gray-500 mt-2">
                            Your password has been successfully reset. Click below to log in magically.
                        </p>
                    </div>

                    {/* Button */}
                    <ReuseButton
                        variant="secondary"
                        className="w-full"
                        onClick={() => router.push("/sign-in")}
                    >
                        Continue
                    </ReuseButton>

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

export default PasswordResetSuccess;
