"use client";

import { Pagination } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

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

    if (meta.totalPage <= 1) return null;

    const handleChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(newPage));
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="flex justify-center mt-10">
            <Pagination
                current={meta.page}
                total={meta.total}
                pageSize={meta.limit}
                onChange={handleChange}
                showSizeChanger={false}
            />
        </div>
    );
};

export default ReusePagination;
