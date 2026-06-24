import { Suspense } from "react";
import Container from "../ui/Container";
import ReusableTabs from "../ui/ReusableTabs";
import SpecialistsDetailsHeader from "./SpecialistsDetailsHeader";
import SpecialistServices from "./SpecialistServices";
import SpecialistPortfolio from "./SpecialistPortfolio";
import SpecialistBusinessInfo from "./SpecialistBusinessInfo";
import SpecialistReviews from "./SpecialistReviews";
import {
    IStylist,
    IService,
    IPortfolioImage,
    IBusinessDetails,
    IStylistAvailability,
    IRatingOverview,
    IReview,
} from "@/types";
import { IMeta } from "../ui/ReusePagination";

type TabValue = "services" | "portfolio" | "business-info" | "reviews";

interface Props {
    stylist: IStylist | null;
    activeTab: TabValue;
    services: IService[];
    serviceMeta: IMeta | null;
    portfolio: IPortfolioImage[];
    businessInfo: { businessDetails: IBusinessDetails; availability: IStylistAvailability[] } | null;
    ratingOverview: IRatingOverview | null;
    reviews: IReview[];
    sort?: string;
}

const SpecialistsDetailsPage = ({
    stylist,
    activeTab,
    services,
    serviceMeta,
    portfolio,
    businessInfo,
    ratingOverview,
    reviews,
    sort,
}: Props) => {
    const tabs = [
        {
            label: "Services",
            value: "services" as TabValue,
            content: <SpecialistServices services={services} stylist={stylist} meta={serviceMeta} />,
        },
        {
            label: "Portfolio",
            value: "portfolio" as TabValue,
            content: <SpecialistPortfolio images={portfolio} stylist={stylist} />,
        },
        {
            label: "Business info",
            value: "business-info" as TabValue,
            content: <SpecialistBusinessInfo data={businessInfo} />,
        },
        {
            label: "Reviews",
            value: "reviews" as TabValue,
            content: <SpecialistReviews overview={ratingOverview} reviews={reviews} sort={sort} />,
        },
    ];

    return (
        <section>
            <SpecialistsDetailsHeader stylist={stylist} />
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
