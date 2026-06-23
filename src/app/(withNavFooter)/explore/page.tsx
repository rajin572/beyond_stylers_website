import ExploreOurSpecialists from '@/components/Explore/ExploreOurSpecialists';
import { getAllStylists } from '@/service/StylistService/StylistServiceApi';

const page = async ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const params = await searchParams;

    const data = await getAllStylists(params);
    console.log("Stylist services /stylist-services/all =>", data);

    return (
        <div>
            <ExploreOurSpecialists />
        </div>
    );
};

export default page;
