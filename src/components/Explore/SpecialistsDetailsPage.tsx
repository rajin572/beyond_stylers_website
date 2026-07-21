"use client";

import { Suspense, ReactNode } from "react";
import Container from "../ui/Container";
import ReusableTabs from "../ui/ReusableTabs";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

interface Props {
    activeTab: TabValue;
    header: ReactNode;
    tabs: { label: string; value: TabValue; content: ReactNode }[];
}

const SpecialistsDetailsPage = ({ activeTab, header, tabs }: Props) => {
    return (
        <section>
            {header}
            <Container className="mt-6">
                <Suspense>
                    <ReusableTabs<TabValue>
                        tabs={tabs}
                        activeTab={activeTab}
                        tabName="tab"
                        align="center"
                    />
                </Suspense>
            </Container>
        </section>
    );
};

export default SpecialistsDetailsPage;
