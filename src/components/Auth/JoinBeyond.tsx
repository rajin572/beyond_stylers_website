"use client";
import { useState } from 'react';
import { Scissors, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import GradientCard from '../shared/GradientCard';
import Image from 'next/image';
import { AllImages } from '../../../public/assets/AllImages';
import ReuseButton from '../ui/Button/ReuseButton';
import Link from 'next/link';

const joinOptions = [
    {
        id: 'client',
        title: "I'm a Client",
        description: "Book appointments and discover beauty professionals near you.",
        icon: <User className="size-5 text-primary-color" />,
    },
    {
        id: 'pro',
        title: "I'm a Beauty Pro",
        description: "Manage your bookings, services, and grow your business.",
        icon: <Scissors className="size-5 text-primary-color" />,
    },
];

const JoinBeyond = () => {
    const [userType, setUserType] = useState<string | null>(null);
    const router = useRouter();

    const handleContinue = () => {
        if (userType === 'pro') {
            window.open('https://stylist.beyondstyles.co.uk/sign-in', '_blank');
        } else if (userType === 'client') {
            router.push('/join/client');
        }
    };

    return (
        <GradientCard from="#99FDFF80" to="#D1B3FF80">
            <div className="flex flex-col items-center min-h-screen justify-center gap-3 py-10 h-full relative z-10">
                <Image src={AllImages.logoXl} alt="Beyond Styles" className="h-25 object-contain mb-10" priority
                    fetchPriority="high" />

                <p className="text-base sm:text-lg lg:text-xl text-base-color">
                    Choose how you want to use our platform
                </p>

                <div className="w-fit">
                    <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-5 mt-5">
                        {joinOptions.map(({ id, title, description, icon }) => (
                            <div
                                key={id}
                                onClick={() => setUserType(id)}
                                className={`${userType === id
                                    ? "border border-secondary-color"
                                    : "border border-[#E1E1E1]"
                                    } w-72 p-5 bg-primary-color rounded-lg cursor-pointer flex flex-col justify-center items-center text-center gap-3`}
                            >
                                <div className="w-fit p-2 bg-secondary-color rounded-full">
                                    {icon}
                                </div>
                                <p className="text-sm sm:text-base lg:text-lg font-bold">
                                    {title}
                                </p>
                                <p className="sm:text-sm lg:text-sm font-bold text-[#6B7280]">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div
                        className={`${!userType ? "hidden" : "flex"} justify-end items-end w-full mt-5`}
                    >
                        <ReuseButton
                            variant="secondary"
                            className="w-fit! text-sm! lg:text-sm! px-5! py-2.5!"
                            onClick={handleContinue}
                        >
                            Continue
                        </ReuseButton>
                    </div>
                </div>

                <div className="flex justify-center items-center gap-2.5 mt-10">
                    <p>Already have an account?</p>
                    <Link href="/sign-in" className="text-secondary-color font-bold">
                        Sign In
                    </Link>
                </div>
            </div>
        </GradientCard>
    );
};

export default JoinBeyond;
