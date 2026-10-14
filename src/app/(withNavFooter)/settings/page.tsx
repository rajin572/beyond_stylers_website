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

const page = async ({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string }>;
}) => {
    const { tab } = await searchParams;
    const activeTab = tab || "edit-profile";

    // The address fetch lives inside its own Suspense boundary and is only built when
    // the Address tab is active — elements passed as props to a client component are
    // rendered on the server even if never mounted, so it would otherwise run for every tab.
    const tabs = [
        { label: "Edit Profile", value: "edit-profile", content: <EditProfileTab /> },
        { label: "Change Password", value: "change-password", content: <ChangePasswordTab /> },
        {
            label: "Address",
            value: "address",
            content:
                activeTab === "address" ? (
                    <Suspense fallback={<TabContentLoader />}>
                        <AddressTabAsync />
                    </Suspense>
                ) : null,
        },
    ];

    return <SettingsPage tabs={tabs} />;
};

export default page;
