import dayjs, { Dayjs } from "dayjs";
import { IScheduleDay, ITimeOff, IActiveBooking } from "@/types";

const SLOT_STEP = 30; // minutes — grid granularity

// "4h 0m" | "3h 30m" | "45m" | "2h" → minutes. Falls back to 30 when unparseable.
export const parseDurationToMinutes = (duration?: string): number => {
    if (!duration) return SLOT_STEP;
    const hours = /(\d+)\s*h/i.exec(duration);
    const mins = /(\d+)\s*m/i.exec(duration);
    const total = (hours ? Number(hours[1]) * 60 : 0) + (mins ? Number(mins[1]) : 0);
    return total > 0 ? total : SLOT_STEP;
};

// "8:00 AM" | "12:30 PM" → minutes since midnight.
export const parseTimeToMinutes = (time: string): number => {
    const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(time.trim());
    if (!m) return 0;
    let h = Number(m[1]) % 12;
    if (m[3].toUpperCase() === "PM") h += 12;
    return h * 60 + Number(m[2]);
};

// minutes since midnight → "8:00 AM"
export const formatMinutesToTime = (minutes: number): string => {
    const h24 = Math.floor(minutes / 60);
    const mm = minutes % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(mm).padStart(2, "0")} ${period}`;
};

export const getScheduleForDate = (
    date: Dayjs,
    schedule: IScheduleDay[]
): IScheduleDay | undefined => {
    const weekday = date.format("dddd"); // "Monday"
    return schedule.find((d) => d.day === weekday);
};

// Whole-day block if the date falls inside any time-off range (inclusive).
export const isDateInTimeOff = (date: Dayjs, timeOff: ITimeOff[]): boolean =>
    timeOff.some((t) => {
        const start = dayjs(t.startDate).startOf("day");
        const end = dayjs(t.endDate).endOf("day");
        return (date.isAfter(start) || date.isSame(start)) && (date.isBefore(end) || date.isSame(end));
    });

// Helper to check if two dates refer to the same calendar day (timezone-safe)
const isSameCalendarDay = (bDate: string, targetDate: Dayjs): boolean => {
    const bDatePrefix = bDate.includes("T") ? bDate.split("T")[0] : bDate.slice(0, 10);
    const targetDateStr = targetDate.format("YYYY-MM-DD");
    if (bDatePrefix === targetDateStr) return true;
    return dayjs(bDate).isSame(targetDate, "day");
};

// True when an existing booking occupies or overlaps with the candidate slot time interval.
// Existing booking occupies [bStart, bStart + needTimeForServiceInMinutes).
// Candidate slot occupies [slotStart, slotStart + slotDuration).
export const isSlotBooked = (
    date: Dayjs,
    time: string,
    activeBooking: IActiveBooking[],
    slotDuration: number = SLOT_STEP
): boolean => {
    const slotStart = parseTimeToMinutes(time);
    const slotEnd = slotStart + (slotDuration > 0 ? slotDuration : SLOT_STEP);

    return activeBooking.some((b) => {
        if (!isSameCalendarDay(b.bookingDate, date)) return false;

        const bStart = parseTimeToMinutes(b.startTime);
        const bDuration =
            typeof b.needTimeForServiceInMinutes === "number" && b.needTimeForServiceInMinutes > 0
                ? b.needTimeForServiceInMinutes
                : SLOT_STEP;
        const bEnd = bStart + bDuration;

        // Two time intervals [slotStart, slotEnd) and [bStart, bEnd) overlap if:
        // slotStart < bEnd && slotEnd > bStart
        return slotStart < bEnd && slotEnd > bStart;
    });
};

// Generate bookable start times for a given day that fit `totalDuration` before close,
// avoiding breaks and (for today) past times.
export const generateDaySlots = (
    day: IScheduleDay,
    totalDuration: number,
    isToday: boolean,
    nowMinutes: number
): string[] => {
    if (!day.isActive) return [];

    const dayStart = parseTimeToMinutes(day.startTime);
    const dayEnd = parseTimeToMinutes(day.endTime);
    const breaks = (day.breaks ?? []).map((b) => ({
        start: parseTimeToMinutes(b.startTime),
        end: parseTimeToMinutes(b.endTime),
    }));

    const slots: string[] = [];
    for (let t = dayStart; t + totalDuration <= dayEnd; t += SLOT_STEP) {
        const overlapsBreak = breaks.some((b) => t < b.end && t + totalDuration > b.start);
        const inFuture = !isToday || t > nowMinutes;
        if (!overlapsBreak && inFuture) slots.push(formatMinutesToTime(t));
    }
    return slots;
};
