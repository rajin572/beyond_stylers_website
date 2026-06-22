import SettingsPage from "@/components/Settings/SettingsPage";
import TagTypes from "@/helpers/TagTypes";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { IAddress } from "@/types";

const page = async ({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string }>;
}) => {
    const { tab } = await searchParams;

    let addresses: IAddress[] = [];

    if (tab === "address") {
        const res = await fetchWithAuth(`/user-addresses/my-address`, {
            next: { tags: [TagTypes.address] },
        });
        const data = await res.json();
        addresses = data?.data || [];

        const response = await fetchWithAuth(`/categories`, {
            next: { tags: [TagTypes.profile] },
        });
        const datares = await response.json();
        console.log(datares)
    }

    return <SettingsPage addresses={addresses} />;
};

export default page;
