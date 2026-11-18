import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TabContentLoader from "@/components/shared/TabContentLoader";
import { getStylistDetails } from "@/service/StylistService/StylistServiceApi";
import { getServerUrl } from "@/helpers/config/envConfig";
import { siteConfig } from "@/config/site";
import { buildMetadata, toDescription } from "@/lib/seo";
import { BusinessInfoTabContent, PortfolioTabContent, ReviewsTabContent, ServicesTabContent, StylistHeaderAsync } from "@/components/BeautyPros/ExploreTabContents";
import SpecialistsDetailsPage from "@/components/BeautyPros/SpecialistsDetailsPage";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const res = await getStylistDetails(id);
    const stylist = res?.data;

    // A stylist that doesn't exist must not be served as an empty 200 page (a "soft 404").
    // Crawlers get metadata before streaming starts (htmlLimitedBots), so this returns a
    // real 404 to them. `res === null` means the API was unreachable: that is NOT "missing",
    // so we fall back to a generic title instead of de-indexing a real profile during an outage.
    const isMissing =
        !!res && (res.statusCode === 404 || res.statusCode === 400 || (res.success !== false && !stylist));
    if (isMissing) notFound();

    if (!stylist) {
        return buildMetadata({ title: "Stylist", path: `/beauty-pros/${id}` });
    }

    const name: string = stylist.businessName || "Stylist";
    const address: string = stylist.location?.address || "";
    const rating = Number(stylist.averageRating ?? 0).toFixed(1);
    const reviews = stylist.totalReview ?? 0;
    const description = toDescription(
        `Book ${name}${address ? ` in ${address}` : ""} on ${siteConfig.name}. View portfolio, services and ${reviews} review${reviews === 1 ? "" : "s"}${reviews ? ` (${rating}★)` : ""} and reserve your appointment online.`,
        160
    );
    const image = stylist.coverPhoto
        ? `${getServerUrl()}${stylist.coverPhoto}`
        : undefined;

    return buildMetadata({
        title: `${name} – Book Hair & Beauty Online`,
        description,
        path: `/beauty-pros/${id}`,
        image,
        type: "profile",
    });
}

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
    //
    // Only the ACTIVE tab's element is built: elements passed as props to a client
    // component are rendered on the server even if the client never mounts them, so
    // building all four fetched services (limit 5000), portfolio, business info and
    // reviews on every tab switch.
    const tabs = [
        {
            label: "Services",
            value: "services" as TabValue,
            content:
                activeTab === "services" ? (
                    <Suspense fallback={<TabContentLoader />}>
                        <ServicesTabContent id={id} page={servicePage} />
                    </Suspense>
                ) : null,
        },
        {
            label: "Portfolio",
            value: "portfolio" as TabValue,
            content:
                activeTab === "portfolio" ? (
                    <Suspense fallback={<TabContentLoader />}>
                        <PortfolioTabContent id={id} />
                    </Suspense>
                ) : null,
        },
        {
            label: "Business info",
            value: "business-info" as TabValue,
            content:
                activeTab === "business-info" ? (
                    <Suspense fallback={<TabContentLoader />}>
                        <BusinessInfoTabContent id={id} />
                    </Suspense>
                ) : null,
        },
        {
            label: "Reviews",
            value: "reviews" as TabValue,
            content:
                activeTab === "reviews" ? (
                    <Suspense fallback={<TabContentLoader />}>
                        <ReviewsTabContent id={id} sort={sort} />
                    </Suspense>
                ) : null,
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
