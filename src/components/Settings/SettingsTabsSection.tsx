"use client";

import { useSearchParams } from "next/navigation";
import ReusableTabs from "@/components/ui/ReusableTabs";
import EditProfileTab from "./tabs/EditProfileTab";
import ChangePasswordTab from "./tabs/ChangePasswordTab";
import AddressTab from "./tabs/AddressTab";
import { IAddress } from "@/types";

const SettingsTabsSection = ({ addresses }: { addresses: IAddress[] }) => {
    const searchParams = useSearchParams();
    const activeTab = searchParams.get("tab") || "edit-profile";

    const tabs = [
        { label: "Edit Profile", value: "edit-profile", content: <EditProfileTab /> },
        { label: "Change Password", value: "change-password", content: <ChangePasswordTab /> },
        { label: "Address", value: "address", content: <AddressTab addresses={addresses} /> },
    ];

    return (
        <ReusableTabs
            tabs={tabs}
            activeTab={activeTab}
            tabName="tab"
            align="center"
        />
    );
};

export default SettingsTabsSection;
