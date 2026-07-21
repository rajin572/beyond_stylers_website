import { getMyAddresses } from "@/service/ProfileService/ProfileServiceApi";
import AddressTab from "./tabs/AddressTab";
import { IAddress } from "@/types";

// Async Server Component — Suspense-wrapped by the page, so fetching the address
// list only ever blocks this one tab's content, never the tab bar or the other
// (fully client-side, data-free) tabs.
export const AddressTabAsync = async () => {
    const data = await getMyAddresses();
    const addresses: IAddress[] = data?.data || [];
    return <AddressTab addresses={addresses} />;
};
