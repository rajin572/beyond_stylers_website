"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import type { CalendarProps } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LuClock } from "react-icons/lu";
import GradientCard, { MOBILE_SOFT_EDGE } from "../shared/GradientCard";
import Container from "../ui/Container";
import BackToPreviousPage from "../ui/BackToPreviousPage";
import BookingDateTimePicker from "./BookingDateTimePicker";
import BookingSpecialistCard from "./BookingSpecialistCard";
import BookingServiceList from "./BookingServiceList";
import BookingPromoCode from "./BookingPromoCode";
import BookingAddressPicker from "./BookingAddressPicker";
import BookingNotes from "./BookingNotes";
import BookingSummary from "./BookingSummary";
import BookingExtraServicesModal from "./BookingExtraServicesModal";
import { SecurePaymentNote, paymentButtonLabel, paymentTagLabel } from "./BookingDepositBreakdown";
import AddNewAddressModal from "../ui/modal/AddNewAddressModal";
import { AllImages } from "../../../public/assets/AllImages";
import { getServerUrl } from "@/helpers/config/envConfig";
import { checkPromo } from "@/service/BookingService/PromoApi";
import { createBooking } from "@/service/BookingService/BookingApi";
import { getPaymentPlan } from "@/utils/bookingPayment";
import {
    parseDurationToMinutes,
    getScheduleForDate,
    isDateInTimeOff,
    generateDaySlots,
    isSlotBooked,
} from "@/utils/bookingSlots";
import {
    IService,
    IBusinessDetails,
    IStylistAvailability,
    IActiveBooking,
    IAddress,
    IAppliedPromo,
} from "@/types";

interface Props {
    stylistId: string;
    selectedService: IService;
    extraServices: IService[];
    businessDetails: IBusinessDetails | null;
    availability: IStylistAvailability | null;
    activeBooking: IActiveBooking[];
    addresses: IAddress[];
}

const BookingBuilder = ({
    stylistId,
    selectedService,
    extraServices,
    businessDetails,
    availability,
    activeBooking,
    addresses,
}: Props) => {
    const router = useRouter();

    const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
    const [startTime, setStartTime] = useState<string | null>(null);
    const [extraIds, setExtraIds] = useState<string[]>([]);
    const [promo, setPromo] = useState<IAppliedPromo | null>(null);
    const [selectedAddressId, setSelectedAddressId] = useState<string>(
        addresses.find((a) => a.isDefault)?._id ?? addresses[0]?._id ?? ""
    );
    const [notes, setNotes] = useState("");

    const [extrasOpen, setExtrasOpen] = useState(false);
    const [addAddressOpen, setAddAddressOpen] = useState(false);

    const [promoInput, setPromoInput] = useState("");
    const [promoLoading, setPromoLoading] = useState(false);
    const [promoError, setPromoError] = useState<string | null>(null);

    const [submitting, setSubmitting] = useState(false);
    // True while we hand the user over to Stripe (keeps the button disabled).
    const [redirecting, setRedirecting] = useState(false);

    const specialistImage = useMemo(
        () =>
            businessDetails?.userId?.profileImage
                ? `${getServerUrl()}${businessDetails.userId.profileImage}`
                : AllImages.dummyProfile,
        [businessDetails]
    );

    // ── Derived data (memoized so memo() children keep stable props) ──
    const extraIdSet = useMemo(() => new Set(extraIds), [extraIds]); // O(1) lookups
    const extras = useMemo(
        () => extraServices.filter((s) => extraIdSet.has(s._id)),
        [extraServices, extraIdSet]
    );
    const chosenServices = useMemo(() => [selectedService, ...extras], [selectedService, extras]);
    const subtotal = useMemo(
        () => chosenServices.reduce((acc, s) => acc + s.price, 0),
        [chosenServices]
    );
    const discount = promo ? (subtotal * promo.discountPercentage) / 100 : 0;
    const total = subtotal - discount;

    // What the customer pays online now vs at the appointment — shown up front, before
    // they confirm, so there is no surprise on the Stripe page.
    const paymentPlan = useMemo(() => getPaymentPlan(businessDetails, total), [businessDetails, total]);

    const totalDuration = useMemo(
        () =>
            parseDurationToMinutes(selectedService.duration) +
            extras.reduce((acc, s) => acc + parseDurationToMinutes(s.duration), 0),
        [selectedService, extras]
    );

    const slots = useMemo(() => {
        if (!availability) return [];
        const day = getScheduleForDate(selectedDate, availability.schedule);
        if (!day) return [];
        if (isDateInTimeOff(selectedDate, availability.timeOff)) return [];
        const isToday = selectedDate.isSame(dayjs(), "day");
        const now = dayjs();
        const daySlots = generateDaySlots(day, totalDuration, isToday, now.hour() * 60 + now.minute());
        return daySlots.filter((slot) => !isSlotBooked(selectedDate, slot, activeBooking, totalDuration));
    }, [availability, selectedDate, totalDuration, activeBooking]);

    // Clear a selected time that no longer fits (e.g. after adding extras)
    useEffect(() => {
        if (startTime && !slots.includes(startTime)) setStartTime(null);
    }, [slots, startTime]);

    // ── Calendar: disable past days, inactive weekdays, and time-off ranges ──
    const disabledDate: CalendarProps<Dayjs>["disabledDate"] = useCallback(
        (current: Dayjs) => {
            if (current && current < dayjs().startOf("day")) return true;
            if (!availability) return false;
            const day = getScheduleForDate(current, availability.schedule);
            if (!day || !day.isActive) return true;
            return isDateInTimeOff(current, availability.timeOff);
        },
        [availability]
    );

    // ── Handlers (stable refs for memoized children) ──
    const handleDateChange = useCallback((date: Dayjs) => {
        setSelectedDate(date);
        setStartTime(null);
    }, []);

    const toggleExtra = useCallback(
        (id: string) =>
            setExtraIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
        []
    );

    const handlePromoChange = useCallback((value: string) => {
        setPromoInput(value);
        setPromoError(null);
    }, []);

    const handleApplyPromo = useCallback(async () => {
        const code = promoInput.trim();
        if (!code) return;
        setPromoLoading(true);
        setPromoError(null);
        try {
            const res = await checkPromo(stylistId, code);
            if (res?.success && res?.data?.hasPromo) {
                setPromo({ code, discountPercentage: res.data.discountPercentage ?? 0 });
                setPromoInput("");
            } else {
                setPromoError("Invalid Promo");
            }
        } catch {
            setPromoError("Invalid Promo");
        } finally {
            setPromoLoading(false);
        }
    }, [promoInput, stylistId]);

    const handleRemovePromo = useCallback(() => {
        setPromo(null);
        setPromoError(null);
    }, []);

    const openExtras = useCallback(() => setExtrasOpen(true), []);
    const closeExtras = useCallback(() => setExtrasOpen(false), []);
    const openAddAddress = useCallback(() => setAddAddressOpen(true), []);
    const closeAddAddress = useCallback(() => {
        setAddAddressOpen(false);
        router.refresh(); // re-fetch addresses after a possible add
    }, [router]);

    const handleConfirm = async () => {
        if (!startTime) {
            toast.error("Please select a date & time first.");
            return;
        }
        if (!selectedAddressId) {
            toast.error("Please add and select an address.");
            return;
        }

        setSubmitting(true);
        // createBooking already swallows errors and returns null/the API body,
        // so it never throws here — try/finally only guarantees the loading reset.
        try {
            const res = await createBooking({
                stylistId,
                serviceIds: chosenServices.map((s) => s._id),
                bookingDate: selectedDate.format("YYYY-MM-DD"),
                startTime,
                needTimeForServiceInMinutes: totalDuration,
                ...(promo ? { promoCode: promo.code } : {}),
                userAddressId: selectedAddressId,
                ...(notes.trim() ? { notes: notes.trim() } : {}),
            });

            if (res?.success) {
                const paymentUrl: string | undefined = res?.data?.paymentLink?.paymentUrl;
                if (paymentUrl) {
                    // The page already showed the Pay now / Pay at appointment split and the
                    // button said what will be charged — go straight to Stripe (external URL,
                    // so a full navigation rather than a client-side route change).
                    setRedirecting(true);
                    window.location.assign(paymentUrl);
                } else {
                    toast.success("Booking created successfully!");
                    router.push("/bookings/my-booking");
                }
            } else {
                toast.error(res?.message ?? "Could not create booking. Please try again.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="relative min-h-screen py-24 lg:py-28 overflow-hidden">
            <GradientCard
                from="#99FDFF50"
                to="#D1B3FF50"
                type="linear"
                angle={105}
                bgClassName={`absolute inset-0 w-full h-full rounded-none md:blur-[200px] ${MOBILE_SOFT_EDGE} z-0`}
            />
            <Container className="relative z-10">
                <div className="mb-5">
                    <BackToPreviousPage />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    {/* Left: date & time */}
                    <BookingDateTimePicker
                        selectedDate={selectedDate}
                        onDateChange={handleDateChange}
                        startTime={startTime}
                        onSelectTime={setStartTime}
                        slots={slots}
                        totalDuration={totalDuration}
                        disabledDate={disabledDate}
                    />

                    {/* Right: overview */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 flex flex-col gap-5">
                        <h2 className="text-lg font-bold text-base-color">Booking Overview</h2>

                        <BookingSpecialistCard
                            image={specialistImage}
                            name={businessDetails?.businessName ?? "Stylist"}
                            address={businessDetails?.businessAddress?.address ?? "—"}
                        />

                        <hr className="border-gray-100" />

                        <BookingServiceList
                            services={chosenServices}
                            primaryServiceId={selectedService._id}
                            canAddExtra={extraServices.length > 0}
                            onRemove={toggleExtra}
                            onAddExtra={openExtras}
                            paymentTag={paymentTagLabel(paymentPlan)}
                        />

                        <hr className="border-gray-100" />

                        <BookingPromoCode
                            promo={promo}
                            value={promoInput}
                            loading={promoLoading}
                            error={promoError}
                            onChange={handlePromoChange}
                            onApply={handleApplyPromo}
                            onRemove={handleRemovePromo}
                        />

                        <hr className="border-gray-100" />

                        <BookingAddressPicker
                            addresses={addresses}
                            selectedId={selectedAddressId}
                            onSelect={setSelectedAddressId}
                            onAddNew={openAddAddress}
                        />

                        <hr className="border-gray-100" />

                        <BookingNotes value={notes} onChange={setNotes} />

                        <hr className="border-gray-100" />

                        <BookingSummary
                            services={chosenServices}
                            promo={promo}
                            discount={discount}
                            total={total}
                            paymentPlan={paymentPlan}
                        />

                        {/* Date/time recap */}
                        <div className="flex items-start gap-2">
                            <LuClock size={16} className={`shrink-0 mt-0.5 ${startTime ? "text-gray-400" : "text-amber-500"}`} />
                            <div>
                                <p className="font-semibold text-base-color text-sm flex items-center gap-1">
                                    Date and time
                                    <span className="text-red-500 font-bold">*</span>
                                </p>
                                <p className={`text-xs mt-0.5 ${startTime ? "text-gray-500" : "text-amber-600 font-medium"}`}>
                                    {startTime
                                        ? `${selectedDate.format("dddd, D MMMM YYYY")} at ${startTime}`
                                        : "Select a date & time on the left (Required)"}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleConfirm}
                            disabled={submitting || redirecting}
                            className="w-full bg-secondary-color text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity cursor-pointer mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting || redirecting
                                ? redirecting
                                    ? "Redirecting to secure payment…"
                                    : "Creating booking..."
                                : paymentButtonLabel(paymentPlan)}
                        </button>

                        <SecurePaymentNote plan={paymentPlan} />

                        {(!startTime || !selectedAddressId) && (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-800 -mt-2 space-y-1">
                                <p className="font-semibold">Required to complete booking:</p>
                                <ul className="list-disc list-inside space-y-0.5 text-amber-700">
                                    {!startTime && <li>Select an appointment date &amp; available time slot</li>}
                                    {!selectedAddressId && <li>Add or select your service location</li>}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </Container>

            <BookingExtraServicesModal
                open={extrasOpen}
                onClose={closeExtras}
                services={extraServices}
                selectedIds={extraIds}
                onToggle={toggleExtra}
            />

            <AddNewAddressModal open={addAddressOpen} onClose={closeAddAddress} />
        </div>
    );
};

export default BookingBuilder;
