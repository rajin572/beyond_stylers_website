import LooksDetails from "@/components/Looks/LooksDetails";
import { getPortfolioByCategory } from "@/service/StylistService/StylistServiceApi";
import { IMeta } from "@/components/ui/ReusePagination";
import { IPortfolioCategoryItem } from "@/types";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return buildMetadata({
        title: "Portfolio Looks",
        description:
            "Browse real hair and beauty looks in this category and find inspiration for your next appointment on Beyond Styles.",
        path: `/explore/${id}`,
    });
}

const PortfolioCategoryPage = async ({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ page?: string }>;
}) => {
    const { id } = await params;
    const { page } = await searchParams;
    const res = await getPortfolioByCategory(id, Number(page) || 1);
    console.log(res)
    const portfolios: IPortfolioCategoryItem[] = res?.data?.portfolios ?? [];
    const meta: IMeta | null = res?.data?.meta ?? null;

    return (
        <div className="min-h-screen">
            <LooksDetails categoryId={id} portfolios={portfolios} meta={meta} />
        </div>
    );
};

export default PortfolioCategoryPage;
