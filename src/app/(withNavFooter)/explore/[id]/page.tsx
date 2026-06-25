import SpecialistsDetailsPage from "@/components/Explore/SpecialistsDetailsPage";
import {
    getStylistDetails,
    getStylistServices,
    getStylistPortfolio,
    getStylistBusinessInfo,
    getRatingOverview,
    getStylistReviews,
} from "@/service/StylistService/StylistServiceApi";
import {
    IStylist,
    IService,
    IPortfolioImage,
    IBusinessDetails,
    IStylistAvailability,
    IRatingOverview,
    IReview,
} from "@/types";
import { IMeta } from "@/components/ui/ReusePagination";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

const page = async ({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ tab?: string; sort?: string; page?: string }>;
}) => {
    const { id } = await params;
    const { tab, sort, page: pageParam } = await searchParams;
    const activeTab: TabValue = (tab as TabValue) || "services";
    const servicePage = Number(pageParam) || 1;

    let stylist: IStylist | null = null;
    let services: IService[] = [];
    let serviceMeta: IMeta | null = null;
    let portfolio: IPortfolioImage[] = [];
    let businessInfo: { businessDetails: IBusinessDetails; availability: IStylistAvailability[] } | null = null;
    let ratingOverview: IRatingOverview | null = null;
    let reviews: IReview[] = [];

    // Start header fetch immediately — awaited in parallel inside each case
    const detailsFetch = getStylistDetails(id);

    switch (activeTab) {
        case "services": {
            const [dr, tabRes] = await Promise.all([detailsFetch, getStylistServices(id, servicePage, 50)]);
            stylist = dr?.data ?? null;
            services = tabRes?.data?.services ?? [];
            serviceMeta = tabRes?.data?.meta ?? null;
            break;
        }
        case "portfolio": {
            const [dr, tabRes] = await Promise.all([detailsFetch, getStylistPortfolio(id)]);
            stylist = dr?.data ?? null;
            portfolio = tabRes?.data ?? [];
            break;
        }
        case "business-info": {
            const [dr, tabRes] = await Promise.all([detailsFetch, getStylistBusinessInfo(id)]);
            stylist = dr?.data ?? null;
            businessInfo = tabRes?.data ?? null;
            break;
        }
        case "reviews": {
            const [dr, overviewRes, reviewsRes] = await Promise.all([
                detailsFetch,
                getRatingOverview(id),
                getStylistReviews(id, sort === "oldest" ? "createdAt" : undefined),
            ]);
            stylist = dr?.data ?? null;
            ratingOverview = overviewRes?.data ?? null;
            reviews = reviewsRes?.data?.data ?? [];
            break;
        }
        default: {
            const dr = await detailsFetch;
            stylist = dr?.data ?? null;
        }
    }

    return (
        <SpecialistsDetailsPage
            stylist={stylist}
            activeTab={activeTab}
            services={services}
            serviceMeta={serviceMeta}
            portfolio={portfolio}
            businessInfo={businessInfo}
            ratingOverview={ratingOverview}
            reviews={reviews}
            sort={sort}
        />
    );
};

export default page;
