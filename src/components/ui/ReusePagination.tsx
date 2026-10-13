"use client";

import { useTransition } from "react";
import { Pagination } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PendingBar from "@/components/shared/PendingBar";

export interface IMeta {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
}

const ReusePagination = ({ meta }: { meta: IMeta }) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    if (meta.totalPage <= 1) return null;

    const handleChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(newPage));
        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`, { scroll: false });
        });
    };

    return (
        <>
            <PendingBar pending={isPending} label="Loading page…" />
            <div className={`flex justify-center mt-10 ${isPending ? "opacity-60 pointer-events-none" : ""}`}>
                <Pagination
                    current={meta.page}
                    total={meta.total}
                    pageSize={meta.limit}
                    onChange={handleChange}
                    showSizeChanger={false}
                />
            </div>
        </>
    );
};

export default ReusePagination;
