"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import Image from "next/image";
import { MdOutlineEmail } from "react-icons/md";
import { LuPhone, LuUser } from "react-icons/lu";
import { IoCameraOutline, IoClose } from "react-icons/io5";
import { Button, Form, Upload } from "antd";
import { useEffect, useState } from "react";
import { AllImages } from "../../../../public/assets/AllImages";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { updateProfile } from "@/service/ProfileService/ProfileServiceApi";
import { useGetUserData } from "@/context/useGetUserData";
import { getServerUrl } from "@/helpers/config/envConfig";

const EditProfileTab = () => {
    const [form] = Form.useForm();
    const userData = useGetUserData();
    const [imageUrl, setImageUrl] = useState<string>(AllImages.dummyProfile?.src);
    const [isCustomImage, setIsCustomImage] = useState(false);

    useEffect(() => {
        if (userData) {
            form.setFieldsValue({
                fullName: userData.fullName,
                email: userData.email,
                mobile: userData.phone,
            });
            if (userData.profileImage) {
                setImageUrl(getServerUrl() + userData.profileImage);
            }
        }
    }, [userData, form]);

    const handleImageUpload = (info: any) => {
        if (info.file.status === "removed") {
            setImageUrl(userData?.profileImage ? getServerUrl() + userData.profileImage : AllImages.dummyProfile?.src);
            setIsCustomImage(false);
        } else {
            const file = info.file.originFileObj || info.file;
            if (file) {
                setImageUrl(URL.createObjectURL(file));
                setIsCustomImage(true);
            }
        }
    };

    const handleRemoveImage = () => {
        setImageUrl(userData?.profileImage ? getServerUrl() + userData.profileImage : AllImages.dummyProfile?.src);
        setIsCustomImage(false);
        form.setFieldValue("image", null);
    };

    const handleFinish = async (values: any) => {
        const submissionData = {
            fullName: values.fullName,
            phone: values.mobile,
        };

        const formData = new FormData();
        formData.append("data", JSON.stringify(submissionData));

        if (values?.image?.file?.originFileObj) {
            formData.append("profileImage", values.image.file.originFileObj);
        }

        await tryCatchWrapper(
            updateProfile,
            { body: formData },
            {
                toastLoadingMessage: "Updating profile...",
                toastSuccessMessage: "Profile updated successfully!",
                toastErrorMessage: "Something went wrong! Please try again.",
            }
        );
    };

    return (
        <div className="max-w-lg mx-auto">
            <ReusableForm form={form} handleFinish={handleFinish}>
                {/* Profile Image Upload */}
                <div className="flex justify-center mb-6">
                    <div className="relative">
                        <Image
                            width={1000}
                            height={1000}
                            fetchPriority='high'
                            priority={true}
                            className="h-30 w-30 rounded-full border-2 border-secondary-color object-cover"
                            src={imageUrl}
                            alt="Profile"
                        />
                        <Form.Item name="image" className="mb-0!">
                            <Upload
                                customRequest={(options) => {
                                    setTimeout(() => {
                                        if (options.onSuccess) options.onSuccess("ok");
                                    }, 1000);
                                }}
                                onChange={handleImageUpload}
                                maxCount={1}
                                accept="image/*"
                                showUploadList={false}
                            >
                                <button
                                    type="button"
                                    className="bg-secondary-color p-2 border-none! absolute bottom-8 right-1 rounded-full cursor-pointer shadow-lg"
                                >
                                    <IoCameraOutline className="w-5 h-5 text-primary-color" />
                                </button>
                            </Upload>
                        </Form.Item>
                        {isCustomImage && (
                            <button
                                type="button"
                                onClick={handleRemoveImage}
                                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 shadow cursor-pointer"
                            >
                                <IoClose className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                </div>

                <ReuseInput
                    name="fullName"
                    label="Full Name"
                    placeholder="Enter your full name"
                    labelClassName="!font-medium !text-secondary-color"
                    inputClassName="!py-2 !w-full"
                    prefix={<LuUser className="mr-1 text-secondary-color" />}
                    rules={[{ required: true, message: "Full name is required" }]}
                />
                <ReuseInput
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    labelClassName="!font-medium !text-secondary-color"
                    inputClassName="!py-2 !w-full disabled:!text-base-color disabled:!border-input-color/60 disabled:!bg-input-color/10"
                    prefix={<MdOutlineEmail className="mr-1 text-secondary-color" />}
                    rules={[{ required: true, type: "email", message: "Valid email is required" }]}
                    disabled={true}
                />
                <ReuseInput
                    name="mobile"
                    inputType="tel"
                    label="Mobile"
                    placeholder="+44 7700 900000"
                    labelClassName="!font-medium !text-secondary-color"
                    inputClassName="!py-2 !w-full"
                    prefix={<LuPhone className="mr-1 text-secondary-color" />}
                    rules={[{ required: true, message: "Mobile is required" }]}
                />

                <Button
                    htmlType="submit"
                    className="w-full !bg-secondary-color !text-white !border-none !py-5 !rounded-xl !text-base !font-semibold mt-2"
                >
                    Update Profile
                </Button>
            </ReusableForm>
        </div>
    );
};

export default EditProfileTab;
