'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Form, Button } from 'antd';
import { toast } from 'sonner';
import { AllImages } from '../../../public/assets/AllImages';
import Container from '../ui/Container';
import ReusableForm from '../ui/Form/ReuseForm';
import ReuseInput from '../ui/Form/ReuseInput';
import { submitContactForm } from '@/service/PortfolioService/PortfolioApi';
import Link from 'next/link';
import { PiInstagramLogo, PiFacebookLogo, PiTiktokLogo } from 'react-icons/pi';
import { siteConfig } from '@/config/site';

const socialIcons: Record<string, React.ReactNode> = {
    facebook: <PiFacebookLogo className="text-2xl" />,
    instagram: <PiInstagramLogo className="text-2xl" />,
    tiktok: <PiTiktokLogo className="text-2xl" />,
};

const formFields = [
    {
        type: 'input',
        name: 'name',
        label: 'Name',
        placeholder: 'Your name',
        rules: [{ required: true, message: 'Please enter your name' }],
    },
    {
        type: 'input',
        name: 'email',
        label: 'Email',
        placeholder: 'you@company.com',
        inputType: 'email',
        rules: [
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Enter a valid email' },
        ],
    },
    {
        type: 'textarea',
        name: 'message',
        label: 'How can we help?',
        placeholder: 'Tell us a little about...',
        rows: 5,
        rules: [{ required: true, message: 'Please enter your message' }],
    },
];

const ContactUsSection = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleFinish = async (values: Record<string, string>) => {
        setLoading(true);
        try {
            const res = await submitContactForm({
                name: values?.name,
                email: values?.email,
                phoneNumber: values?.phone,
                message: values?.message,
            });
            if (res?.success) {
                toast.success('Message sent successfully!');
                form.resetFields();
            } else {
                toast.error(res?.message ?? 'Failed to send message. Please try again.');
            }
        } catch {
            toast.error('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-16 lg:py-20 mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                {/* Left — image */}
                <Image
                    src={AllImages.contactUs}
                    alt="Contact"
                    width={1000}
                    height={1000}
                    fetchPriority="high"
                    priority={true}
                    className="object-cover aspect-square rounded-xl"
                />

                {/* Right — form */}
                <div className="flex flex-col gap-2">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-base-color mb-10">
                        Get in touch
                    </h2>
                    <p className="text-gray-500 text-sm mb-4">
                        You can reach us anytime via{' '}
                        <a
                            href={`mailto:${siteConfig.contactEmail}`}
                            className="text-secondary-color font-medium"
                        >
                            {siteConfig.contactEmail}
                        </a>
                    </p>

                    <div className="flex items-center gap-3 mb-6 text-secondary-color">
                        {siteConfig.social.map((item) => (
                            <Link
                                key={item.platform}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={item.platform}
                                className="p-2 rounded-full border border-secondary-color/20 hover:bg-secondary-color/10 transition-colors"
                            >
                                {socialIcons[item.platform]}
                            </Link>
                        ))}
                    </div>

                    <ReusableForm form={form} handleFinish={handleFinish}>
                        {formFields.map((field) =>
                            field.type === 'textarea' ? (
                                <ReuseInput
                                    key={field.name}
                                    name={field.name}
                                    label={field.label}
                                    placeholder={field.placeholder}
                                    inputType="textarea"
                                    rows={field.rows}
                                    rules={field.rules}
                                />
                            ) : (
                                <ReuseInput
                                    key={field.name}
                                    name={field.name}
                                    label={field.label}
                                    placeholder={field.placeholder}
                                    type={field.inputType ?? 'text'}
                                    rules={field.rules}
                                />
                            )
                        )}

                        <ReuseInput
                            name="phone"
                            label="Phone number"
                            placeholder="+1 (555) 000-0000"
                            wrapperClassName="flex-1"
                        />

                        <Button
                            htmlType="submit"
                            type="primary"
                            loading={loading}
                            className="w-full !h-11 !bg-secondary-color !border-secondary-color !rounded-xl !text-white font-semibold mt-2"
                        >
                            Send Message
                        </Button>
                    </ReusableForm>
                </div>
            </div>
        </Container>
    );
};

export default ContactUsSection;
