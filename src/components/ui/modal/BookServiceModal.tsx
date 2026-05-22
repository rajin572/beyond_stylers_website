"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal, Button, Checkbox } from "antd";
import ReusableForm from "@/components/ui/Form/ReuseForm";
import ReuseInput from "@/components/ui/Form/ReuseInput";
import ReuseDatePicker from "@/components/ui/Form/ReuseDatePicker";
import ReuseTimePicker from "@/components/ui/Form/ReuseTimePicker";
import { useState } from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { LuCalendarDays, LuClock, LuUser, LuMail, LuPhone, LuPlus, LuX } from "react-icons/lu";
import ApplyCouponOption from "@/components/shared/ApplyCouponOption";
import ExtraServicePicker, { type Service } from "@/components/shared/ExtraServicePicker";

type BookServiceModalProps = {
    open: boolean;
    onClose: () => void;
    service: Service | null;
};

type BookingDetails = {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    notes?: string;
};

const BOOKING_FEE = 5.0;
const PROMO_DISCOUNT = 10.0;

const parsePrice = (price: string) => parseFloat(price.replace("£", ""));

const BookServiceModal = ({ open, onClose, service }: BookServiceModalProps) => {
    const [form] = Form.useForm();
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
    const [couponStatus, setCouponStatus] = useState<any>(null);
    const [extraServices, setExtraServices] = useState<Service[]>([]);
    const [extraModalOpen, setExtraModalOpen] = useState(false);

    const servicePrice = service ? parsePrice(service.price) : 0;
    const extraTotal = extraServices.reduce((acc, s) => acc + parsePrice(s.price), 0);
    const total = servicePrice + extraTotal + BOOKING_FEE - PROMO_DISCOUNT;

    const allSelectedServices = service ? [service, ...extraServices] : extraServices;
    const showRemove = allSelectedServices.length > 1;

    const handleAddExtra = (s: Service) => {
        setExtraServices((prev) => [...prev, s]);
        setExtraModalOpen(false);
    };

    const handleRemoveExtra = (id: string) => {
        setExtraServices((prev) => prev.filter((s) => s.id !== id));
    };

    const handleFinish = (values: any) => {
        setBookingDetails({
            name: values.name,
            email: values.email,
            phone: values.phone,
            date: values.date ? values.date.format("D MMM YYYY") : "",
            time: values.time ? values.time.format("h:mm A") : "",
            notes: values.notes,
        });
    };

    const handleClose = () => {
        form.resetFields();
        setSelectedDate(null);
        setBookingDetails(null);
        setExtraServices([]);
        onClose();
    };

    return (
        <>
            <Modal
                open={open}
                onCancel={handleClose}
                footer={null}
                title={
                    !bookingDetails ? (
                        <div>
                            <p className="text-base-color font-bold text-lg">Complete your booking</p>
                            <p className="text-gray-400 text-sm font-normal mt-0.5">
                                Enter your details to book {service?.name}.{" "}
                                <span className="font-medium text-gray-500">No login required.</span>
                            </p>
                        </div>
                    ) : null
                }
                centered
                className="lg:w-4xl! md:w-xl w-[90%]!"
            >
                {!bookingDetails ? (
                    /* ── Booking Form ── */
                    <div className="mt-4 max-h-[80vh] overflow-y-auto pr-1">
                        <ReusableForm form={form} handleFinish={handleFinish} className="space-y-0">

                            <ReuseInput
                                name="name"
                                label="Name"
                                placeholder="Jane Doe"
                                labelClassName="!font-medium !text-base-color"
                                inputClassName="!py-2"
                                rules={[{ required: true, message: "Name is required" }]}
                            />

                            <ReuseInput
                                name="email"
                                label="Email"
                                type="email"
                                placeholder="jane.doe@example.com"
                                labelClassName="!font-medium !text-base-color"
                                inputClassName="!py-2"
                                rules={[
                                    { required: true, message: "Email is required" },
                                    { type: "email", message: "Enter a valid email" },
                                ]}
                            />

                            <ReuseInput
                                name="phone"
                                label="Phone Number"
                                placeholder="07700 900000"
                                labelClassName="!font-medium !text-base-color"
                                inputClassName="!py-2"
                                rules={[{ required: true, message: "Phone number is required" }]}
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <ReuseDatePicker
                                    name="date"
                                    label="Date"
                                    placeholder="Select date"
                                    labelClassName="!font-medium !text-base-color"
                                    onChange={(_date, dateString) => {
                                        setSelectedDate(Array.isArray(dateString) ? dateString[0] : dateString);
                                    }}
                                    rules={[{ required: true, message: "Date is required" }]}
                                />

                                <ReuseTimePicker
                                    name="time"
                                    label="Time"
                                    format="h:mm A"
                                    placeholder="Select time"
                                    labelClassName="!font-medium !text-base-color"
                                    date={selectedDate}
                                    minuteStep={30}
                                    rules={[{ required: true, message: "Time is required" }]}
                                />
                            </div>

                            <ReuseInput
                                name="notes"
                                label="Notes (optional)"
                                inputType="textarea"
                                placeholder="Enter notes"
                                labelClassName="!font-medium !text-base-color"
                                rows={3}
                            />

                            {/* ── Selected Services ── */}
                            <div className="space-y-3 my-5">
                                <div className="space-y-2">
                                    {allSelectedServices.map((s) => (
                                        <div
                                            key={s.id}
                                            className="flex items-start justify-between p-3 bg-secondary-color/10 border border-secondary-color rounded-md"
                                        >
                                            <div className="space-y-1">
                                                <h2 className="lg:text-base sm:text-sm text-sm font-medium">{s.name}</h2>
                                                <p className="text-xs text-gray-500">{s.duration}</p>
                                                <h2 className="text-sm font-bold">{s.price}</h2>
                                            </div>
                                            {showRemove && s.id !== service?.id && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveExtra(s.id)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors mt-0.5 cursor-pointer"
                                                >
                                                    <LuX size={16} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <Button
                                    htmlType="button"
                                    onClick={() => setExtraModalOpen(true)}
                                    className="w-fit !bg-base-color !text-white !border-none !py-5 !rounded-xl !font-semibold"
                                    icon={<LuPlus size={15} />}
                                >
                                    Add Extra Service
                                </Button>
                            </div>

                            <ApplyCouponOption successStatus={couponStatus} setSuccessStatus={setCouponStatus} />

                            <Form.Item name="createAccount" valuePropName="checked" className="!mb-4">
                                <Checkbox className="!text-sm !text-gray-600">
                                    Create an account / Sign in for faster bookings next time
                                </Checkbox>
                            </Form.Item>

                            {/* Service Summary */}
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 mb-4">
                                <p className="font-semibold text-base-color mb-3">Service</p>
                                <div className="flex flex-col gap-2 text-sm">
                                    {allSelectedServices.map((s) => (
                                        <div key={s.id} className="flex justify-between">
                                            <span className="text-base-color">{s.name}</span>
                                            <span className="text-base-color font-medium">{s.price}</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between text-gray-400">
                                        <span>Booking fee</span>
                                        <span>£{BOOKING_FEE.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Promo &quot;HELLO10&quot;</span>
                                        <span className="text-red-400">-£{PROMO_DISCOUNT.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-base-color pt-2 border-t border-gray-200 mt-1">
                                        <span>Total</span>
                                        <span>£{total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <Button
                                htmlType="submit"
                                className="w-full !bg-secondary-color !text-white !border-none !py-5 !rounded-xl !font-semibold"
                            >
                                Confirm Booking
                            </Button>

                        </ReusableForm>
                    </div>
                ) : (
                    /* ── Success State ── */
                    <div className="flex flex-col items-center gap-5 py-6 px-2">
                        <BsCheckCircleFill className="text-secondary-color" size={64} />

                        <div className="text-center">
                            <h3 className="text-xl font-bold text-base-color">Booking Confirmed!</h3>
                            <p className="text-gray-400 text-sm mt-1">
                                Your appointment has been successfully booked.
                            </p>
                        </div>

                        {/* Booking info rows */}
                        <div className="w-full bg-gray-50 rounded-xl border border-gray-100 divide-y divide-gray-100">
                            <div className="flex items-center gap-3 px-4 py-3">
                                <LuUser className="text-secondary-color shrink-0" size={18} />
                                <span className="text-sm text-base-color font-medium">{bookingDetails.name}</span>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3">
                                <LuMail className="text-secondary-color shrink-0" size={18} />
                                <span className="text-sm text-base-color font-medium">{bookingDetails.email}</span>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3">
                                <LuPhone className="text-secondary-color shrink-0" size={18} />
                                <span className="text-sm text-base-color font-medium">{bookingDetails.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3">
                                <LuCalendarDays className="text-secondary-color shrink-0" size={18} />
                                <span className="text-sm text-base-color font-medium">
                                    {bookingDetails.date} at {bookingDetails.time}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3">
                                <LuClock className="text-secondary-color shrink-0" size={18} />
                                <span className="text-sm text-base-color font-medium">
                                    {allSelectedServices.map((s) => s.name).join(", ")} · {service?.duration}
                                </span>
                            </div>
                        </div>

                        {/* Price summary */}
                        <div className="w-full bg-gray-50 rounded-xl border border-gray-100 p-4">
                            <div className="flex flex-col gap-2 text-sm">
                                {allSelectedServices.map((s) => (
                                    <div key={s.id} className="flex justify-between text-gray-400">
                                        <span>{s.name}</span>
                                        <span>{s.price}</span>
                                    </div>
                                ))}
                                <div className="flex justify-between text-gray-400">
                                    <span>Booking fee</span>
                                    <span>£{BOOKING_FEE.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>Promo &quot;HELLO10&quot;</span>
                                    <span className="text-red-400">-£{PROMO_DISCOUNT.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-bold text-base-color pt-2 border-t border-gray-200 mt-1">
                                    <span>Total</span>
                                    <span>£{total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <Button
                            onClick={handleClose}
                            className="w-full !bg-secondary-color !text-white !border-none !py-5 !rounded-xl !font-semibold"
                        >
                            Done
                        </Button>
                    </div>
                )}
            </Modal>

            <ExtraServicePicker
                open={extraModalOpen}
                onClose={() => setExtraModalOpen(false)}
                onAdd={handleAddExtra}
                excludeIds={allSelectedServices.map((s) => s.id)}
            />
        </>
    );
};

export default BookServiceModal;
