import ExploreOurSpecialists from '@/components/Explore/ExploreOurSpecialists';
import { getAllStylists } from '@/service/StylistService/StylistServiceApi';
import { IStylist } from '@/types';
import { IMeta } from '@/components/ui/ReusePagination';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
    title: "Explore Stylists",
    description:
        "Browse and book verified hair and beauty stylists near you. Filter by service, rating, and location to find your perfect match on Beyond Styles.",
    path: "/explore",
});

const page = async ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const params = await searchParams;

    const data = await getAllStylists(params);
    const stylists: IStylist[] = data?.data || [];
    const meta: IMeta = data?.meta ?? { page: 1, limit: 1, total: 0, totalPage: 1 };

    return (
        <div>
            <ExploreOurSpecialists stylists={stylists} meta={meta} />
        </div>
    );
};

export default page;
