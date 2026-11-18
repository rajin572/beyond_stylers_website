"use client";
import { Form } from "antd";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import { RiPhoneLine } from "react-icons/ri";
import Image from "next/image";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReuseButton from "@/components/ui/Button/ReuseButton";
import AuthSectionTemplate from "@/components/shared/AuthSectionTemplet";
import { AllImages } from "../../../public/assets/AllImages";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { registerUser } from "@/service/AuthService/AuthServiceAPi";
import Cookies from "js-cookie";

interface FormValues {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    password: string;
    repeatPassword: string
}

const JoinClient = () => {
    const [form] = Form.useForm();
    const router = useRouter();

    const myRoute = usePathname();
    const path = myRoute.split('/').filter(Boolean).pop()

    const onFinish = async (values: FormValues) => {

        const data = {
            fullName: values.firstName + " " + values.lastName,
            email: values.email,
            phone: values.mobile,
            password: values.repeatPassword,
            role: path === "client" && "user",
        };

        const res = await tryCatchWrapper(
            registerUser,
            { body: data },
            {
                toastLoadingMessage: "Creating account...",
                toastSuccessMessage: "OTP sent To your email!",
            }
        );
        if (res?.success) {
            Cookies.remove("bsw_forget_token");
            Cookies.remove("bsw_access_token");
            Cookies.remove("bsw_forgot_otp_match_token");
            form.resetFields();
            router.push("/join/client/otp-verify");
        }
    };

    return (
        <AuthSectionTemplate imageScr={AllImages.join?.src} skip>
            <div className="flex flex-col justify-center w-full max-w-[90%] mx-auto py-10">
                <Image
                    src={AllImages.logoXl}
                    alt="Beyond Styles"
                    className="max-w-60 h-auto mx-auto mb-10"
                    priority
                    fetchPriority="high"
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
                                    { pattern: /[A-Z]/, message: "Password must contain at least one uppercase letter" },
                                    { pattern: /[a-z]/, message: "Password must contain at least one lowercase letter" },
                                    { pattern: /[0-9]/, message: "Password must contain at least one number" },
                                    { pattern: /[^A-Za-z0-9]/, message: "Password must contain at least one special character" },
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
                <p className="text-center text-sm sm:text-base text-gray-500 mt-2">
                    Are you a beauty professional?{" "}
                    <a href="https://stylist.beyondstyles.co.uk/join/pro" className="text-secondary-color font-semibold">
                        Join as a pro
                    </a>
                </p>
            </div>
        </AuthSectionTemplate>
    );
};

export default JoinClient;
