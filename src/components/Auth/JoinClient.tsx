"use client";
import { Form } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import { RiPhoneLine } from "react-icons/ri";
import Image from "next/image";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import AuthSectionTemplate from "@/components/shared/AuthSectionTemplet";
import { AllImages } from "../../../public/assets/AllImages";

const JoinClient = () => {
    const [form] = Form.useForm();
    const router = useRouter();

    const onFinish = (values: { firstName: string; lastName: string; email: string; mobile: string; password: string; repeatPassword: string }) => {
        console.log(values);
        router.push("/join/client/otp-verify");
    };

    return (
        <AuthSectionTemplate imageScr={AllImages.join?.src} skip>
            <div className="flex flex-col justify-center w-full max-w-[90%] mx-auto py-10">
                <Image
                    src={AllImages.logoXl}
                    alt="Beyond Stylers"
                    className="max-w-60 h-auto mx-auto mb-10"
                />

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color text-center mb-6">
                    Sign up
                </h1>

                <div className="max-w-2xl w-full mx-auto">
                    <ReusableForm form={form} handleFinish={onFinish}>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                            <ReuseInput
                                name="firstName"
                                label="First Name"
                                placeholder="Enter your name"
                                rules={[{ required: true, message: "First name is required" }]}
                            />
                            <ReuseInput
                                name="lastName"
                                label="Last Name"
                                placeholder="Enter your name"
                                rules={[{ required: true, message: "Last name is required" }]}
                            />

                            <ReuseInput
                                name="email"
                                label="Email"
                                placeholder="Enter your email"
                                prefix={<MdOutlineEmail size={20} />}
                                rules={[
                                    { required: true, message: "Email is required" },
                                    { type: "email", message: "Invalid email address" },
                                ]}
                            />
                            <ReuseInput
                                name="mobile"
                                label="Mobile"
                                placeholder="Enter your phone number"
                                prefix={<RiPhoneLine size={20} />}
                                rules={[{ required: true, message: "Mobile number is required" }]}
                            />
                            <ReuseInput
                                inputType="password"
                                name="password"
                                label="Password"
                                placeholder="••••••••"
                                prefix={<MdPassword size={20} />}
                                rules={[
                                    { required: true, message: "Password is required" },
                                    { min: 8, message: "Password must be at least 8 characters" },
                                ]}
                            />
                            <ReuseInput
                                inputType="password"
                                name="repeatPassword"
                                label="Repeat Password"
                                placeholder="••••••••"
                                prefix={<MdPassword size={20} />}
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
                        </div>
                        <ReuseButton
                            htmlType="submit"
                            variant="secondary"
                            className="w-full mt-2"
                        >
                            Create account
                        </ReuseButton>
                    </ReusableForm>
                </div>

                <p className="text-center text-sm sm:text-base lg:text-lg text-gray-500 mt-6">
                    Already have an account?{" "}
                    <Link href="/sign-in" className="text-secondary-color font-semibold">
                        Log in
                    </Link>
                </p>
            </div>
        </AuthSectionTemplate>
    );
};

export default JoinClient;
