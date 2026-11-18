import type { Metadata } from "next";
import LooksDetails from "@/components/Looks/LooksDetails";
import JsonLd from "@/components/seo/JsonLd";
import { getPortfolioByCategory } from "@/service/StylistService/StylistServiceApi";
import { IMeta } from "@/components/ui/ReusePagination";
import { IPortfolioCategoryItem } from "@/types";
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import { categoryPath, stylistPath } from "@/lib/seoData";
import { getServerUrl } from "@/helpers/config/envConfig";

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ page?: string }>;

const pageOf = (page?: string) => Math.max(1, Number(page) || 1);
const listPath = (id: string, page: number) =>
    page > 1 ? `${categoryPath(id)}?page=${page}` : categoryPath(id);

// Same call (URL + options) in generateMetadata and the page, so Next runs it once.
const loadCategory = async (id: string, page: number) => {
    const res = await getPortfolioByCategory(id, page);
    const portfolios: IPortfolioCategoryItem[] = res?.data?.portfolios ?? [];
    const meta: IMeta | null = res?.data?.meta ?? null;
    // The list endpoint has no category name of its own; every item carries its category.
    const category = portfolios.find((p) => typeof p?.categoryId === "object")?.categoryId;
    const categoryName = category?.categoryName?.trim() || "";
    return { portfolios, meta, categoryName };
};

export async function generateMetadata({
    params,
    searchParams,
}: {
    params: Params;
    searchParams: SearchParams;
}): Promise<Metadata> {
    const { id } = await params;
    const page = pageOf((await searchParams).page);
    const { categoryName } = await loadCategory(id, page);
    const name = categoryName ? `${categoryName} Looks` : "Portfolio Looks";

    return buildMetadata({
        title: `${name} – Real Work by UK Stylists${page > 1 ? ` (page ${page})` : ""}`,
        description: categoryName
            ? `Browse real ${categoryName.toLowerCase()} looks by verified UK hair and beauty professionals, then book the stylist behind the style on Beyond Styles.`
            : "Browse real hair and beauty looks by verified UK professionals and book the stylist behind the style on Beyond Styles.",
        path: listPath(id, page),
    });
}

const PortfolioCategoryPage = async ({
    params,
    searchParams,
}: {
    params: Params;
    searchParams: SearchParams;
}) => {
    const { id } = await params;
    const page = pageOf((await searchParams).page);
    const { portfolios, meta, categoryName } = await loadCategory(id, page);
    const heading = categoryName ? `${categoryName} looks` : "Portfolio looks";

    return (
        <div className="min-h-screen">
            <JsonLd
                data={[
                    collectionPageJsonLd({
                        path: listPath(id, page),
                        name: heading,
                        description: `${heading} by hair and beauty professionals on Beyond Styles.`,
                        items: portfolios
                            .filter((p) => p?.userId?.businessDetailsId?.businessName)
                            .map((p) => ({
                                name: `${heading} by ${p.userId.businessDetailsId.businessName}`,
                                path: stylistPath(p.userId.businessDetailsId.businessName),
                                ...(p.image ? { image: `${getServerUrl()}${p.image}` } : {}),
                            })),
                    }),
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Portfolio", path: "/explore" },
                        { name: heading, path: categoryPath(id) },
                    ]),
                ]}
            />
            <LooksDetails categoryId={id} heading={heading} portfolios={portfolios} meta={meta} />
        </div>
    );
};

export default PortfolioCategoryPage;
