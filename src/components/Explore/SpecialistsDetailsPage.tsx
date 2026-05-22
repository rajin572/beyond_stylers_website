"use client";

import { useSearchParams } from "next/navigation";
import Container from "../ui/Container";
import ReusableTabs from "../ui/ReusableTabs";
import SpecialistsDetailsHeader from "./SpecialistsDetailsHeader";
import SpecialistServices from "./SpecialistServices";
import SpecialistPortfolio from "./SpecialistPortfolio";
import SpecialistBusinessInfo from "./SpecialistBusinessInfo";
import SpecialistReviews from "./SpecialistReviews";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

const tabs = [
    { label: "Services", value: "services" as TabValue, content: <SpecialistServices /> },
    { label: "Portfolio", value: "portfolio" as TabValue, content: <SpecialistPortfolio /> },
    { label: "Business info", value: "business-info" as TabValue, content: <SpecialistBusinessInfo /> },
    { label: "Reviews", value: "reviews" as TabValue, content: <SpecialistReviews /> },
];

const SpecialistsDetailsPage = () => {
    const searchParams = useSearchParams();
    const activeTab = (searchParams.get("tab") as TabValue) || "services";

    return (
        <section className="">
            <SpecialistsDetailsHeader />
            <Container className="mt-6">
                <ReusableTabs<TabValue>
                    tabs={tabs}
                    activeTab={activeTab}
                    tabName="tab"
                    align="center"
                />
            </Container>
        </section>
    );
};

export default SpecialistsDetailsPage;
