/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { ChangeEvent, useEffect, useTransition } from "react";
import PendingBar from "@/components/shared/PendingBar";
import { FiSearch } from "react-icons/fi";
import { IoFilter } from "react-icons/io5";
import { MdMyLocation } from "react-icons/md";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Form, Typography } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import ReuseInput from "./ReuseInput";
import ReusableForm from "./ReuseForm";
import ReuseDatePicker from "./ReuseDatePicker";
import ReuseSelect from "./ReuseSelect";
import ReuseButton from "../Button/ReuseButton";

const MILES_TO_KM = 1.60934;

const RANGE_MILES = [1, 2, 5, 10, 25, 50];

const RANGE_OPTIONS = RANGE_MILES.map((miles) => ({
    value: (miles * MILES_TO_KM).toFixed(2),
    label: `${miles} mile${miles === 1 ? "" : "s"}`,
}));

const WORK_TYPE_OPTIONS = [
    { value: "all", label: "All" },
    { value: "salon", label: "Salon" },
    { value: "home", label: "Home" },
    { value: "mobile", label: "Mobile" },
];

const TREATMENT_TYPE_OPTIONS = [
    { value: "all", label: "All" },
    { value: "Skin Care", label: "Skin Care" },
    { value: "Nails", label: "Nails" },
    { value: "Brows & Lashes", label: "Brows & Lashes" },
    { value: "Make-up", label: "Make-up" },
    { value: "Hair Removal", label: "Hair Removal" },
    { value: "Hairdressing", label: "Hairdressing" },
];

const MIN_RATING_OPTIONS = [
    { value: "all", label: "All" },
    { value: "1", label: "1+" },
    { value: "2", label: "2+" },
    { value: "3", label: "3+" },
    { value: "4", label: "4+" },
    { value: "5", label: "5" },
];

interface ReuseSearchWithFiltreProps {
    isFilter?: boolean;
}

const ReuseSearchWithFiltre = ({ isFilter = false }: ReuseSearchWithFiltreProps) => {
    const [form] = Form.useForm();
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const router = useRouter();
    const { replace } = router;
    const [isPending, startTransition] = useTransition();
    // All URL updates go through a transition so we can show a loading indicator
    // while the server re-fetches the list.
    const navigate = (url: string) =>
        startTransition(() => {
            replace(url, { scroll: false });
        });

    const [filter, setFilter] = React.useState(false);
    // lat/long are only available after the user shares their device location
    const [coords, setCoords] = React.useState<{ lat: number; long: number } | null>(() => {
        const lat = searchParams.get("lat");
        const long = searchParams.get("long");
        return lat && long ? { lat: Number(lat), long: Number(long) } : null;
    });

    const debounce = <T extends (...args: any[]) => void>(func: T, wait: number) => {
        let timeout: NodeJS.Timeout;
        return function (...args: Parameters<T>) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    };

    const debounceSearch = debounce((value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set("search", value);
        } else {
            params.delete("search");
        }
        params.set("page", "1");
        navigate(`${pathName}?${params.toString()}`);
    }, 200);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        debounceSearch(e.target.value);
    };

    // Pull lat/long from the device. Distance/range can only be chosen once we have them.
    const handleUseLocation = () => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setCoords({ lat: latitude, long: longitude });
            },
            () => {
                setCoords(null);
            }
        );
    };

    useEffect(() => {
        if (!isFilter) return;
        form.setFieldsValue({
            search: searchParams.get("search"),
            range: searchParams.get("range") || null,
            workType: searchParams.get("workType") || "all",
            treatments: searchParams.get("treatments") || "all",
            specificDate: searchParams.get("specificDate")
                ? dayjs(searchParams.get("specificDate"), "YYYY-MM-DD")
                : null,
            minimumRating: searchParams.get("minimumRating") || "all",
        });
    }, [searchParams, form, isFilter]);

    const handleFinish = (values: any) => {
        const params = new URLSearchParams(searchParams);

        // Location + range: only meaningful when we have device coordinates
        if (coords) {
            params.set("lat", String(coords.lat));
            params.set("long", String(coords.long));
            if (values.range) params.set("range", values.range);
            else params.delete("range");
        } else {
            params.delete("lat");
            params.delete("long");
            params.delete("range");
        }

        // "all" means no filter -> don't send it
        if (values.workType && values.workType !== "all") params.set("workType", values.workType);
        else params.delete("workType");

        if (values.treatments && values.treatments !== "all") params.set("treatments", values.treatments);
        else params.delete("treatments");

        if (values.minimumRating && values.minimumRating !== "all")
            params.set("minimumRating", values.minimumRating);
        else params.delete("minimumRating");

        if (values?.specificDate) params.set("specificDate", values.specificDate.format("YYYY-MM-DD"));
        else params.delete("specificDate");

        params.set("page", "1");
        navigate(`${pathName}?${params.toString()}`);
        setFilter(false);
    };

    const handleReset = () => {
        form.resetFields();
        setCoords(null);
        const params = new URLSearchParams(searchParams);
        ["search", "lat", "long", "range", "workType", "treatments", "specificDate", "minimumRating", "page"].forEach(
            (key) => params.delete(key)
        );
        navigate(`${pathName}?${params.toString()}`);
        setFilter(false);
    };

    return (
        <div className="flex justify-end">
            <PendingBar pending={isPending} label="Loading results…" />
            <div className="relative w-full sm:w-[420px]">
                <ReusableForm form={form} handleFinish={handleFinish}>
                    <ReuseInput
                        suffix={
                            <div className="flex items-center gap-2">
                                <FiSearch className="text-base-color size-5" />
                                {isFilter && (
                                    <IoFilter
                                        onClick={() => setFilter((prev) => !prev)}
                                        className="text-secondary-color size-5 cursor-pointer"
                                    />
                                )}
                            </div>
                        }
                        onChange={handleSearch}
                        name="search"
                        inputClassName="!bg-primary-color !rounded-full !text-base-color !border-none !shadow-sm text-lg font-semibold !w-full !py-2.5 !px-4"
                        placeholder="Search here"
                        type="text"
                    />

                    {isFilter && (
                        <div
                            style={{
                                maxHeight: filter ? "min(500px, 70svh)" : "0px",
                                transition: "max-height 0.5s ease",
                            }}
                            className="absolute top-full left-0 right-0 z-50 bg-white rounded-xl shadow-lg mt-2 overflow-y-auto overflow-x-hidden"
                        >
                            <div className="w-full p-4">

                                {/* Use device location to unlock distance/range */}
                                <Typography.Title level={5} className="!text-base-color !font-normal">
                                    Location
                                </Typography.Title>
                                <button
                                    type="button"
                                    onClick={handleUseLocation}
                                    className="flex items-center gap-1 text-secondary-color text-sm font-medium mb-3 cursor-pointer"
                                >
                                    {coords ? (
                                        <>
                                            <IoCheckmarkCircle className="size-4 text-emerald-500" />
                                            Location added ({coords.lat.toFixed(4)}, {coords.long.toFixed(4)})
                                        </>
                                    ) : (
                                        <>
                                            <MdMyLocation className="size-4" />
                                            Use your location
                                        </>
                                    )}
                                </button>

                                <ReuseSelect
                                    name="range"
                                    label="Distance"
                                    placeholder={coords ? "Select" : "Use your location first"}
                                    labelClassName="!text-base-color !font-normal"
                                    disabled={!coords}
                                    allowClear={true}
                                    options={RANGE_OPTIONS}
                                />

                                <ReuseSelect
                                    name="workType"
                                    label="Works From"
                                    placeholder="Select"
                                    labelClassName="!text-base-color !font-normal"
                                    allowClear={true}
                                    options={WORK_TYPE_OPTIONS}
                                />

                                <ReuseSelect
                                    name="treatments"
                                    label="Treatment Type"
                                    placeholder="Select"
                                    labelClassName="!text-base-color !font-normal"
                                    allowClear={true}
                                    options={TREATMENT_TYPE_OPTIONS}
                                />

                                <ReuseDatePicker name="specificDate" label="Specify Date" />

                                <ReuseSelect
                                    name="minimumRating"
                                    label="Min. Rating"
                                    placeholder="Select"
                                    labelClassName="!text-base-color !font-normal"
                                    allowClear={true}
                                    options={MIN_RATING_OPTIONS}
                                />

                                <p
                                    className="cursor-pointer text-secondary-color text-end mb-5 font-semibold !text-sm sm:!text-sm lg:!text-base"
                                    onClick={handleReset}
                                >
                                    Reset
                                </p>
                                <ReuseButton
                                    htmlType="submit"
                                    variant="secondary"
                                    className="w-full !text-sm sm:!text-sm lg:!text-base"
                                >
                                    Apply Filters
                                </ReuseButton>
                            </div>
                        </div>
                    )}
                </ReusableForm>
            </div>
        </div>
    );
};

export default ReuseSearchWithFiltre;
