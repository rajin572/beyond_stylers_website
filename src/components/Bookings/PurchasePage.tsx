"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { Calendar, Button } from "antd";
import dayjs, { Dayjs } from "dayjs";
import type { CalendarProps } from "antd";
import {
    LuPencil,
    LuPlus,
    LuX,
    LuClock,
    LuMapPin,
    LuFileText,
} from "react-icons/lu";
import { BsStarFill, BsCreditCard2Front } from "react-icons/bs";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import GradientCard from "../shared/GradientCard";
import Container from "../ui/Container";
import ApplyCouponOption from "../shared/ApplyCouponOption";
import ExtraServicePicker, { type Service } from "../shared/ExtraServicePicker";
import Loading from "@/app/(withNavFooter)/loading";

/* ── Time slots: 09:00 → 19:00 every 30 min ── */
const TIME_SLOTS: string[] = [];
for (let h = 9; h <= 23; h++) {
    TIME_SLOTS.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 24) TIME_SLOTS.push(`${String(h).padStart(2, "0")}:30`);
}

const BOOKING_FEE = 5.0;
const PROMO_DISCOUNT = 10.0;

type BookingData = {
    service: Service;
    extraServices: Service[];
    specialistName: string;
    specialistRating: string;
    location?: string;
};

const parsePrice = (price: string) => parseFloat(price.replace("£", ""));

const PurchasePage = () => {
    const router = useRouter();
    const [bookingData, setBookingData] = useState<BookingData | null>(null);
    const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [extraServices, setExtraServices] = useState<Service[]>([]);
    const [servicePickerOpen, setServicePickerOpen] = useState(false);
    const [location, setLocation] = useState("");
    const [editingLocation, setEditingLocation] = useState(false);
    const [notes, setNotes] = useState("");
    const [editingNotes, setEditingNotes] = useState(false);
    const [couponStatus, setCouponStatus] = useState<any>(null);

    useEffect(() => {
        const raw = localStorage.getItem("beyondBookingData");
        if (!raw) {
            router.push("/explore");
            return;
        }
        try {
            const data: BookingData = JSON.parse(raw);
            setBookingData(data);
            setExtraServices(data.extraServices ?? []);
            if (data.location) setLocation(data.location);
        } catch {
            router.push("/explore");
        }
    }, [router]);

    if (!bookingData) return <div className="min-h-screen" ><GradientCard
        from="#99FDFF80"
        to="#D1B3FF80"
        type="linear"
        angle={135}
        bgClassName="absolute inset-0 w-full h-full rounded-none blur-[200px] z-0"
    />
        <Loading />
    </div>;


    const primaryService = bookingData.service;
    const allServices = [primaryService, ...extraServices];
    const servicesTotal = allServices.reduce((acc, s) => acc + parsePrice(s.price), 0);
    const total = servicesTotal + BOOKING_FEE - PROMO_DISCOUNT;
    const showRemove = allServices.length > 1;

    /* ── Derive confirmed date/time automatically ── */
    const confirmedDateTime = selectedTime
        ? { date: selectedDate.format("dddd, D MMMM YYYY"), time: selectedTime }
        : null;

    /* ── Filter time slots: disable past times when today is selected ── */
    const isToday = selectedDate.isSame(dayjs(), "day");
    const availableTimeSlots = TIME_SLOTS.filter((slot) => {
        if (!isToday) return true;
        const [h, m] = slot.split(":").map(Number);
        const now = dayjs();
        return h > now.hour() || (h === now.hour() && m > now.minute());
    });

    const handleAddExtra = (s: Service) => {
        setExtraServices((prev) => [...prev, s]);
        setServicePickerOpen(false);
    };

    const handleRemoveExtra = (id: string) => {
        setExtraServices((prev) => prev.filter((s) => s.id !== id));
    };

    const handleLocationSave = (val: string) => {
        setLocation(val);
        const raw = localStorage.getItem("beyondBookingData");
        if (raw) {
            try {
                const data = JSON.parse(raw);
                localStorage.setItem("beyondBookingData", JSON.stringify({ ...data, location: val }));
            } catch { /* ignore */ }
        }
    };

    const disabledDate: CalendarProps<Dayjs>["disabledDate"] = (current) =>
        current && current < dayjs().startOf("day");

    return (
        <div className="relative min-h-screen py-28 overflow-hidden">
            <GradientCard
                from="#99FDFF50"
                to="#D1B3FF50"
                type="linear"
                angle={105}
                bgClassName="absolute inset-0 w-full h-full rounded-none blur-[200px] z-0"
            />
            <Container className="relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                    {/* ── Left: Pick a Date & Time ── */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <h2 className="text-lg font-bold text-base-color mb-4">Pick a Date & Time</h2>

                        <Calendar
                            fullscreen={false}
                            disabledDate={disabledDate}
                            value={selectedDate}
                            onSelect={(date) => {
                                setSelectedDate(date);
                                setSelectedTime(null);
                            }}
                            className="rounded-xl border border-gray-100"
                        />

                        <div className="mt-5">
                            <p className="text-sm font-semibold text-base-color mb-3">Available Times</p>
                            {availableTimeSlots.length === 0 ? (
                                <p className="text-sm text-gray-400">No available slots for today. Please select another date.</p>
                            ) : (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-52 overflow-y-auto pr-1">
                                    {availableTimeSlots.map((slot) => (
                                        <button
                                            key={slot}
                                            type="button"
                                            onClick={() => setSelectedTime(slot)}
                                            className={`text-sm font-medium py-2 rounded-lg border transition-colors cursor-pointer ${selectedTime === slot
                                                ? "bg-base-color text-white border-base-color"
                                                : "bg-gray-50 text-base-color border-gray-200 hover:border-base-color"
                                                }`}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ── Right: Overview & Pay ── */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
                        <h2 className="text-lg font-bold text-base-color">Overview & Pay</h2>

                        {/* Specialist card */}
                        <div className="flex items-center gap-3 p-3 bg-secondary-color/10 border border-secondary-color rounded-xl">
                            <Image
                                src={AllImages?.model9}
                                alt="specialist"
                                width={52}
                                height={52}
                                className="w-13 h-13 rounded-full object-cover object-top shrink-0"
                            />
                            <div>
                                <p className="font-semibold text-base-color">{bookingData.specialistName}</p>
                                <div className="flex items-center gap-1 mt-0.5">
                                    <BsStarFill className="text-warning" size={13} />
                                    <span className="text-sm text-gray-500">{bookingData.specialistRating} rating</span>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Services */}
                        <div className="space-y-3">
                            <div className="space-y-2">
                                {allServices.map((s) => (
                                    <div
                                        key={s.id}
                                        className="flex items-start justify-between p-3 bg-secondary-color/10 border border-secondary-color rounded-md"
                                    >
                                        <div className="space-y-1">
                                            <h2 className="lg:text-base sm:text-sm text-sm font-medium">{s.name}</h2>
                                            <p className="text-xs text-gray-500">{s.duration}</p>
                                            <h2 className="text-sm font-bold">{s.price}</h2>
                                        </div>
                                        {showRemove && s.id !== primaryService.id && (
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
                                onClick={() => setServicePickerOpen(true)}
                                className="w-fit !bg-base-color !text-white !border-none !py-5 !rounded-xl !font-semibold"
                                icon={<LuPlus size={15} />}
                            >
                                Add Extra Service
                            </Button>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Coupon */}
                        <ApplyCouponOption successStatus={couponStatus} setSuccessStatus={setCouponStatus} />

                        <hr className="border-gray-100" />

                        {/* Booking Summary */}
                        <div>
                            <p className="font-semibold text-base-color text-sm mb-2">Booking Summary</p>
                            <div className="flex flex-col gap-1.5 text-sm">
                                {allServices.map((s) => (
                                    <div key={s.id} className="flex justify-between text-gray-500">
                                        <span className="truncate pr-2">{s.name}</span>
                                        <span className="shrink-0">{s.price}</span>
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
                                <div className="flex justify-between font-bold text-base-color pt-2 border-t border-gray-100 mt-1">
                                    <span>Total</span>
                                    <span>£{total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Payment */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-gray-500">
                                <BsCreditCard2Front size={18} />
                                <p className="font-semibold text-base-color text-sm">Payment</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => router.push("/settings?tab=payment-method")}
                                className="text-gray-400 hover:text-base-color transition-colors cursor-pointer"
                                title="Edit payment method"
                            >
                                <LuPencil size={15} />
                            </button>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Date and time — auto-populated, no edit icon */}
                        <div className="flex items-start gap-2">
                            <LuClock size={16} className="text-gray-400 shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-base-color text-sm">Date and time</p>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    {confirmedDateTime
                                        ? `${confirmedDateTime.date} at ${confirmedDateTime.time}`
                                        : "Select a date & time on the left"}
                                </p>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Location */}
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2 flex-1">
                                <LuMapPin size={16} className="text-gray-400 shrink-0 mt-0.5" />
                                <div className="flex-1">
                                    <p className="font-semibold text-base-color text-sm">Your Location</p>
                                    {editingLocation ? (
                                        <input
                                            autoFocus
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                            onBlur={() => {
                                                setEditingLocation(false);
                                                handleLocationSave(location);
                                            }}
                                            placeholder="Enter your address"
                                            className="mt-1 text-xs w-full border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-secondary-color"
                                        />
                                    ) : (
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            {location || "Add your address"}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setEditingLocation(true)}
                                className="text-gray-400 hover:text-base-color transition-colors cursor-pointer shrink-0"
                            >
                                <LuPencil size={15} />
                            </button>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Notes */}
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2 flex-1">
                                <LuFileText size={16} className="text-gray-400 shrink-0 mt-0.5" />
                                <div className="flex-1">
                                    <p className="font-semibold text-base-color text-sm">Notes</p>
                                    {editingNotes ? (
                                        <textarea
                                            autoFocus
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            onBlur={() => setEditingNotes(false)}
                                            placeholder="Any notes for the stylist..."
                                            rows={3}
                                            className="mt-1 text-xs w-full border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-secondary-color resize-none"
                                        />
                                    ) : (
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            {notes || "Add notes"}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setEditingNotes(true)}
                                className="text-gray-400 hover:text-base-color transition-colors cursor-pointer shrink-0"
                            >
                                <LuPencil size={15} />
                            </button>
                        </div>

                        {/* Create & Pay */}
                        <button
                            type="button"
                            onClick={() => {
                                if (!confirmedDateTime) {
                                    toast.error("Please select a date & time first.");
                                    return;
                                }
                                toast.success("Booking created! Redirecting to payment...");
                            }}
                            className="w-full bg-secondary-color text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity cursor-pointer mt-1"
                        >
                            Create & Pay
                        </button>
                    </div>
                </div>
            </Container>

            <ExtraServicePicker
                open={servicePickerOpen}
                onClose={() => setServicePickerOpen(false)}
                onAdd={handleAddExtra}
                excludeIds={allServices.map((s) => s.id)}
            />
        </div>
    );
};

export default PurchasePage;
