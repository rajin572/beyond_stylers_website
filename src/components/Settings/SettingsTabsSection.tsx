"use client";

import { useSearchParams } from "next/navigation";
import ReusableTabs from "@/components/ui/ReusableTabs";
import EditProfileTab from "./tabs/EditProfileTab";
import ChangePasswordTab from "./tabs/ChangePasswordTab";
import AddressTab from "./tabs/AddressTab";
import PaymentMethodTab from "./tabs/PaymentMethodTab";

const tabs = [
    { label: "Edit Profile", value: "edit-profile", content: <EditProfileTab /> },
    { label: "Change Password", value: "change-password", content: <ChangePasswordTab /> },
    { label: "Address", value: "address", content: <AddressTab /> },
    { label: "Payment Method", value: "payment-method", content: <PaymentMethodTab /> },
];

const SettingsTabsSection = () => {
    const searchParams = useSearchParams();
    const activeTab = searchParams.get("tab") || "edit-profile";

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
