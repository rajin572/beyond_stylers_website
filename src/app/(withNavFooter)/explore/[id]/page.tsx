import type { Metadata } from "next";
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
import { getStylistDetails } from "@/service/StylistService/StylistServiceApi";
import { getServerUrl } from "@/helpers/config/envConfig";
import { siteConfig, absoluteUrl } from "@/config/site";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const res = await getStylistDetails(id);
    const stylist = res?.data;

    if (!stylist) {
        return {
            title: "Stylist",
            description: siteConfig.description,
            alternates: { canonical: `/explore/${id}` },
        };
    }

    const name: string = stylist.businessName || "Stylist";
    const address: string = stylist.location?.address || "";
    const rating = Number(stylist.averageRating ?? 0).toFixed(1);
    const reviews = stylist.totalReview ?? 0;
    const description = `Book ${name}${address ? ` in ${address}` : ""} on ${siteConfig.name}. View portfolio, services and ${reviews} review${reviews === 1 ? "" : "s"} (${rating}★) and reserve your appointment online.`;
    const image = stylist.coverPhoto
        ? `${getServerUrl()}${stylist.coverPhoto}`
        : siteConfig.ogImage;
    const url = absoluteUrl(`/explore/${id}`);

    return {
        title: name,
        description,
        alternates: { canonical: `/explore/${id}` },
        openGraph: {
            type: "profile",
            url,
            title: `${name} | ${siteConfig.name}`,
            description,
            images: [{ url: image, alt: name }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${name} | ${siteConfig.name}`,
            description,
            images: [image],
        },
    };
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
