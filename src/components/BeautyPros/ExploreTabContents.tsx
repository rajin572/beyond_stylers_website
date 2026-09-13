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
//
// `id` here is actually the stylist's businessName — the /beauty-pros/[id] URL
// segment is the business name, not the database _id (SEO-friendly links; the
// backend resolves the name→record lookup for /stylist-services/all/:id only).
// Every other stylist endpoint (services, portfolio, business-info, reviews)
// still requires the real _id, so each tab below resolves it via
// getStylistDetails(id) first, then uses dr.data._id for its own fetch —
// this makes those a sequential await instead of the previous Promise.all,
// since the second fetch now depends on the first one's result.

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
    const dr = await getStylistDetails(id);
    const stylist = dr?.data ?? null;
    const tabRes = await getStylistServices(stylist?._id ?? id, page, 5000);
    return (
        <SpecialistServices
            services={tabRes?.data?.services ?? []}
            stylist={stylist}
            meta={tabRes?.data?.meta ?? null}
        />
    );
};

export const PortfolioTabContent = async ({ id }: { id: string }) => {
    const dr = await getStylistDetails(id);
    const stylist = dr?.data ?? null;
    const tabRes = await getStylistPortfolio(stylist?._id ?? id);
    return <SpecialistPortfolio images={tabRes?.data ?? []} stylist={stylist} />;
};

export const BusinessInfoTabContent = async ({ id }: { id: string }) => {
    const dr = await getStylistDetails(id);
    const stylistId = dr?.data?._id ?? id;
    const tabRes = await getStylistBusinessInfo(stylistId);
    return <SpecialistBusinessInfo data={tabRes?.data ?? null} />;
};

export const ReviewsTabContent = async ({ id, sort }: { id: string; sort?: string }) => {
    const dr = await getStylistDetails(id);
    const stylistId = dr?.data?._id ?? id;
    const [overviewRes, reviewsRes] = await Promise.all([
        getRatingOverview(stylistId),
        getStylistReviews(stylistId, sort === "oldest" ? "createdAt" : undefined),
    ]);
    return (
        <SpecialistReviews
            overview={overviewRes?.data ?? null}
            reviews={reviewsRes?.data?.review ?? []}
            sort={sort}
        />
    );
};
