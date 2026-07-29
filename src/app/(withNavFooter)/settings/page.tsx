import { Suspense } from "react";
import SettingsPage from "@/components/Settings/SettingsPage";
import EditProfileTab from "@/components/Settings/tabs/EditProfileTab";
import ChangePasswordTab from "@/components/Settings/tabs/ChangePasswordTab";
import { AddressTabAsync } from "@/components/Settings/SettingsTabContents";
import TabContentLoader from "@/components/shared/TabContentLoader";

export const metadata = {
    title: "Settings",
    robots: { index: false, follow: false },
};

const page = async () => {
    // No I/O here at all — the address fetch lives entirely inside its own
    // Suspense boundary below, so it never blocks the page shell or the other
    // (data-free) tabs.
    const tabs = [
        { label: "Edit Profile", value: "edit-profile", content: <EditProfileTab /> },
        { label: "Change Password", value: "change-password", content: <ChangePasswordTab /> },
        {
            label: "Address",
            value: "address",
            content: (
                <Suspense fallback={<TabContentLoader />}>
                    <AddressTabAsync />
                </Suspense>
            ),
        },
    ];

    return <SettingsPage tabs={tabs} />;
};

export default page;
