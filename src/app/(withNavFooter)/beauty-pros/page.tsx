import type { Metadata } from 'next';
import { getAllStylists } from '@/service/StylistService/StylistServiceApi';
import { IStylist } from '@/types';
import { IMeta } from '@/components/ui/ReusePagination';
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from '@/lib/seo';
import { stylistPath } from '@/lib/seoData';
import { getServerUrl } from '@/helpers/config/envConfig';
import JsonLd from '@/components/seo/JsonLd';
import ExploreOurSpecialists from '@/components/BeautyPros/ExploreOurSpecialists';

type SearchParams = { [key: string]: string | string[] | undefined };

const title = "Hair & Beauty Stylists Near You";
const description =
    "Browse and book verified hair and beauty stylists across the UK. Filter by service, rating, location and date, compare portfolios and reviews, and book online.";

// Canonical keeps only the page number: filtered views (search, location, rating…)
// point at the unfiltered list so they don't compete with it in search results.
const listPath = (page: number) => (page > 1 ? `/beauty-pros?page=${page}` : "/beauty-pros");
const pageOf = (params: SearchParams) => Math.max(1, Number(params.page) || 1);

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
    const page = pageOf(await searchParams);
    return buildMetadata({
        title: page > 1 ? `${title} (page ${page})` : title,
        description,
        path: listPath(page),
    });
}

const page = async ({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) => {
    const params = await searchParams;

    const data = await getAllStylists(params);
    const stylists: IStylist[] = data?.data || [];
    const meta: IMeta = data?.meta ?? { page: 1, limit: 1, total: 0, totalPage: 1 };
    const path = listPath(pageOf(params));

    return (
        <div>
            <JsonLd
                data={[
                    collectionPageJsonLd({
                        path,
                        name: title,
                        description,
                        items: stylists
                            .filter((s) => s?.businessName)
                            .map((s) => ({
                                name: s.businessName,
                                path: stylistPath(s.businessName),
                                ...(s.coverPhoto ? { image: `${getServerUrl()}${s.coverPhoto}` } : {}),
                            })),
                    }),
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Stylists", path: "/beauty-pros" },
                    ]),
                ]}
            />
            <ExploreOurSpecialists stylists={stylists} meta={meta} />
        </div>
    );
};

export default page;
