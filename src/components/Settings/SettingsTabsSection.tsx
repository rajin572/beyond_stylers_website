"use client";

import { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import ReusableTabs from "@/components/ui/ReusableTabs";

interface Props {
    tabs: { label: string; value: string; content: ReactNode }[];
}

const SettingsTabsSection = ({ tabs }: Props) => {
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
