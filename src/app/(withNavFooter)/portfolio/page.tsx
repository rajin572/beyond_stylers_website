import ChooseLooks from "@/components/Looks/ChooseLooks";
import { getCategories } from "@/service/StylistService/StylistServiceApi";
import { IMeta } from "@/components/ui/ReusePagination";
import { ICategory } from "@/types";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: "Portfolio",
    description:
        "Get inspired by real work from hair and beauty professionals. Explore looks by category and find your next style on Beyond Styles.",
    path: "/portfolio",
});

const PortfolioPage = async ({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; search?: string }>;
}) => {
    const { page, search } = await searchParams;
    const res = await getCategories(Number(page) || 1, search);
    const categories: ICategory[] = res?.data?.categories ?? [];
    const meta: IMeta | null = res?.data?.meta ?? null;

    return (
        <div>
            <ChooseLooks categories={categories} meta={meta} />
        </div>
    );
};

export default PortfolioPage;
