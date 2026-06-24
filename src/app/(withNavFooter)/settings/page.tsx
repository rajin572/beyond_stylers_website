import SettingsPage from "@/components/Settings/SettingsPage";
import { getMyAddresses } from "@/service/ProfileService/ProfileServiceApi";
import { IAddress } from "@/types";

const page = async ({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string }>;
}) => {
    const { tab } = await searchParams;

    let addresses: IAddress[] = [];

    if (tab === "address") {
        const data = await getMyAddresses();
        addresses = data?.data || [];
        console.log(data)
    }


    return <SettingsPage addresses={addresses} />;
};

export default page;
