import {
    getStylistDetails,
    getStylistServices,
    getStylistPortfolio,
    getStylistBusinessInfo,
    getRatingOverview,
    getStylistReviews,
} from "@/service/StylistService/StylistServiceApi";
import SpecialistsDetailsHeader from "./SpecialistsDetailsHeader";
import StylistJsonLd from "@/components/seo/StylistJsonLd";
import SpecialistServices from "./SpecialistServices";
import SpecialistPortfolio from "./SpecialistPortfolio";
import SpecialistBusinessInfo from "./SpecialistBusinessInfo";
import SpecialistReviews from "./SpecialistReviews";

// Each of these is an independent async Server Component, Suspense-wrapped by the
// page — Next.js dedupes repeated getStylistDetails(id) calls within the same
// render (Request Memoization), so fetching it again here doesn't cost a second
// network round-trip. This lets the header and each tab stream in on their own,
// instead of the whole page blocking on one shared await.

export const StylistHeaderAsync = async ({ id }: { id: string }) => {
    const dr = await getStylistDetails(id);
    const stylist = dr?.data ?? null;
    return (
        <>
            {stylist && <StylistJsonLd stylist={stylist} id={id} />}
            <SpecialistsDetailsHeader stylist={stylist} />
        </>
    );
};

export const ServicesTabContent = async ({ id, page }: { id: string; page: number }) => {
    const [dr, tabRes] = await Promise.all([
        getStylistDetails(id),
        getStylistServices(id, page, 50),
    ]);
    return (
        <SpecialistServices
            services={tabRes?.data?.services ?? []}
            stylist={dr?.data ?? null}
            meta={tabRes?.data?.meta ?? null}
        />
    );
};

export const PortfolioTabContent = async ({ id }: { id: string }) => {
    const [dr, tabRes] = await Promise.all([getStylistDetails(id), getStylistPortfolio(id)]);
    return <SpecialistPortfolio images={tabRes?.data ?? []} stylist={dr?.data ?? null} />;
};

export const BusinessInfoTabContent = async ({ id }: { id: string }) => {
    const tabRes = await getStylistBusinessInfo(id);
    return <SpecialistBusinessInfo data={tabRes?.data ?? null} />;
};

export const ReviewsTabContent = async ({ id, sort }: { id: string; sort?: string }) => {
    const [overviewRes, reviewsRes] = await Promise.all([
        getRatingOverview(id),
        getStylistReviews(id, sort === "oldest" ? "createdAt" : undefined),
    ]);
    return (
        <SpecialistReviews
            overview={overviewRes?.data ?? null}
            reviews={reviewsRes?.data?.review ?? []}
            sort={sort}
        />
    );
};
