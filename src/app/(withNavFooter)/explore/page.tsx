import ExploreOurSpecialists from '@/components/Explore/ExploreOurSpecialists';
import { getAllStylists } from '@/service/StylistService/StylistServiceApi';
import { IStylist } from '@/types';

const page = async ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const params = await searchParams;

    const data = await getAllStylists(params);
    const stylists: IStylist[] = data?.data || [];

    console.log(stylists)

    return (
        <div>
            <ExploreOurSpecialists stylists={stylists} />
        </div>
    );
};

export default page;
