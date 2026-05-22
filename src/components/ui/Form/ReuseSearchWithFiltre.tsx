/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { ChangeEvent, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { IoFilter } from "react-icons/io5";
import { MdMyLocation } from "react-icons/md";
import { Form, Typography } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import ReuseInput from "./ReuseInput";
import ReusableForm from "./ReuseForm";
import ReuseDatePicker from "./ReuseDatePicker";
import ReuseSelect from "./ReuseSelect";
import ReuseButton from "../Button/ReuseButton";

const DISTANCE_OPTIONS = [
    { value: "1", label: "1 km" },
    { value: "5", label: "5 km" },
    { value: "10", label: "10 km" },
    { value: "25", label: "25 km" },
    { value: "50", label: "50 km" },
];

const WORKS_FROM_OPTIONS = [
    { value: "anywhere", label: "Anywhere" },
    { value: "salon_based", label: "Salon-based" },
    { value: "mobile", label: "Mobile" },
    { value: "home_based", label: "Home based" },
];

const TREATMENT_TYPE_OPTIONS = [
    { value: "all_beauty_treatments", label: "All beauty treatments" },
    { value: "hairdressing", label: "Hairdressing" },
    { value: "hair_removal", label: "Hair Removal" },
    { value: "make_up", label: "Make-up" },
    { value: "brows_lashes", label: "Brows & Lashes" },
    { value: "nails", label: "Nails" },
    { value: "skin_care", label: "Skin Care" },
];

const MIN_RATING_OPTIONS = [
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

    const [filter, setFilter] = React.useState(false);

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
        replace(`${pathName}?${params.toString()}`, { scroll: false });
    }, 200);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        debounceSearch(e.target.value);
    };

    const handleUseLocation = () => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                );
                const data = await res.json();
                const postcode = data?.address?.postcode || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
                form.setFieldValue("postCode", postcode);
            } catch {
                form.setFieldValue("postCode", `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
            }
        });
    };

    useEffect(() => {
        if (!isFilter) return;
        form.setFieldsValue({
            search: searchParams.get("search"),
            postCode: searchParams.get("postCode"),
            distance: searchParams.get("distance") || null,
            worksFrom: searchParams.get("worksFrom") || null,
            treatmentType: searchParams.get("treatmentType") || null,
            date: searchParams.get("date") ? dayjs(searchParams.get("date"), "YYYY-MM-DD") : null,
            minRating: searchParams.get("minRating") || null,
        });
    }, [searchParams, form, isFilter]);

    const handleFinish = (values: any) => {
        const params = new URLSearchParams(searchParams);
        if (values.postCode) params.set("postCode", values.postCode); else params.delete("postCode");
        if (values.distance) params.set("distance", values.distance); else params.delete("distance");
        if (values.worksFrom) params.set("worksFrom", values.worksFrom); else params.delete("worksFrom");
        if (values.treatmentType) params.set("treatmentType", values.treatmentType); else params.delete("treatmentType");
        if (values?.date) {
            params.set("date", values.date.format("YYYY-MM-DD"));
        } else {
            params.delete("date");
        }
        if (values.minRating) params.set("minRating", values.minRating); else params.delete("minRating");
        replace(`${pathName}?${params.toString()}`, { scroll: false });
        setFilter(false);
    };

    const handleReset = () => {
        form.resetFields();
        const params = new URLSearchParams(searchParams);
        ["search", "postCode", "distance", "worksFrom", "treatmentType", "date", "minRating"].forEach((key) => params.delete(key));
        replace(`${pathName}?${params.toString()}`, { scroll: false });
        setFilter(false);
    };

    return (
        <div className="flex justify-end">
            <div className="relative w-full sm:w-[420px]">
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
                            maxHeight: filter ? "800px" : "0px",
                            overflow: "hidden",
                            transition: "max-height 0.5s ease",
                        }}
                        className="absolute top-full left-0 right-0 z-50 bg-white rounded-xl shadow-lg mt-2"
                    >
                        <ReusableForm form={form} handleFinish={handleFinish}>
                            <div className="w-full p-4">

                                <Typography.Title level={5} className="!text-base-color !font-normal">
                                    Post Code
                                </Typography.Title>
                                <ReuseInput name="postCode" placeholder="Post Code here" type="text" />
                                <button
                                    type="button"
                                    onClick={handleUseLocation}
                                    className="flex items-center gap-1 text-secondary-color text-sm font-medium -mt-3 mb-3 cursor-pointer"
                                >
                                    <MdMyLocation className="size-4" />
                                    Use your location
                                </button>

                                <ReuseSelect
                                    name="distance"
                                    label="Distance"
                                    placeholder="Select"
                                    labelClassName="!text-base-color !font-normal"
                                    allowClear={true}
                                    options={DISTANCE_OPTIONS}
                                />

                                <ReuseSelect
                                    name="worksFrom"
                                    label="Works From"
                                    placeholder="Select"
                                    labelClassName="!text-base-color !font-normal"
                                    allowClear={true}
                                    options={WORKS_FROM_OPTIONS}
                                />

                                <ReuseSelect
                                    name="treatmentType"
                                    label="Treatment Type"
                                    placeholder="Select"
                                    labelClassName="!text-base-color !font-normal"
                                    allowClear={true}
                                    options={TREATMENT_TYPE_OPTIONS}
                                />

                                <ReuseDatePicker name="date" label="Specify Date" />

                                <ReuseSelect
                                    name="minRating"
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
                        </ReusableForm>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReuseSearchWithFiltre;