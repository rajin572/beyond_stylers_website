import { Suspense } from "react";
import SpecialistsDetailsPage from "@/components/Explore/SpecialistsDetailsPage";
import {
    StylistHeaderAsync,
    ServicesTabContent,
    PortfolioTabContent,
    BusinessInfoTabContent,
    ReviewsTabContent,
} from "@/components/Explore/ExploreTabContents";
import TabContentLoader from "@/components/shared/TabContentLoader";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

const page = async ({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ tab?: string; sort?: string; page?: string }>;
}) => {
    // Only reads params/searchParams — no I/O — so this resolves instantly and
    // the tab bar never waits on any of the (much slower) data fetches below.
    const { id } = await params;
    const { tab, sort, page: pageParam } = await searchParams;
    const activeTab: TabValue = (tab as TabValue) || "services";
    const servicePage = Number(pageParam) || 1;

    // Each tab's content is its own Suspense-wrapped async Server Component —
    // it streams in independently once its own fetch resolves.
    const tabs = [
        {
            label: "Services",
            value: "services" as TabValue,
            content: (
                <Suspense fallback={<TabContentLoader />}>
                    <ServicesTabContent id={id} page={servicePage} />
                </Suspense>
            ),
        },
        {
            label: "Portfolio",
            value: "portfolio" as TabValue,
            content: (
                <Suspense fallback={<TabContentLoader />}>
                    <PortfolioTabContent id={id} />
                </Suspense>
            ),
        },
        {
            label: "Business info",
            value: "business-info" as TabValue,
            content: (
                <Suspense fallback={<TabContentLoader />}>
                    <BusinessInfoTabContent id={id} />
                </Suspense>
            ),
        },
        {
            label: "Reviews",
            value: "reviews" as TabValue,
            content: (
                <Suspense fallback={<TabContentLoader />}>
                    <ReviewsTabContent id={id} sort={sort} />
                </Suspense>
            ),
        },
    ];

    return (
        <SpecialistsDetailsPage
            activeTab={activeTab}
            header={
                <Suspense fallback={<TabContentLoader />}>
                    <StylistHeaderAsync id={id} />
                </Suspense>
            }
            tabs={tabs}
        />
    );
};

export default page;
