import type { Metadata } from "next";
import ChooseLooks from "@/components/Looks/ChooseLooks";
import JsonLd from "@/components/seo/JsonLd";
import { getCategories } from "@/service/StylistService/StylistServiceApi";
import { IMeta } from "@/components/ui/ReusePagination";
import { ICategory } from "@/types";
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import { categoryPath } from "@/lib/seoData";
import { getServerUrl } from "@/helpers/config/envConfig";

type SearchParams = Promise<{ page?: string; search?: string }>;

const title = "Hair & Beauty Portfolio Inspiration";
const description =
    "Get inspired by real work from UK hair and beauty professionals. Explore looks by category, compare styles, and book the stylist behind the look on Beyond Styles.";

const pageOf = (page?: string) => Math.max(1, Number(page) || 1);
// Search results canonicalise to the plain list; pagination keeps its page number.
const listPath = (page: number) => (page > 1 ? `/explore?page=${page}` : "/explore");

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
    const page = pageOf((await searchParams).page);
    return buildMetadata({
        title: page > 1 ? `${title} (page ${page})` : title,
        description,
        path: listPath(page),
    });
}

const PortfolioPage = async ({ searchParams }: { searchParams: SearchParams }) => {
    const { page, search } = await searchParams;
    const res = await getCategories(Number(page) || 1, search);
    const categories: ICategory[] = res?.data?.categories ?? [];
    const meta: IMeta | null = res?.data?.meta ?? null;

    return (
        <div>
            <JsonLd
                data={[
                    collectionPageJsonLd({
                        path: listPath(pageOf(page)),
                        name: title,
                        description,
                        items: categories
                            .filter((c) => c?.categoryName)
                            .map((c) => ({
                                name: c.categoryName,
                                path: categoryPath(c._id),
                                ...(c.categoryImage ? { image: `${getServerUrl()}${c.categoryImage}` } : {}),
                            })),
                    }),
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Portfolio", path: "/explore" },
                    ]),
                ]}
            />
            <ChooseLooks categories={categories} meta={meta} />
        </div>
    );
};

export default PortfolioPage;
