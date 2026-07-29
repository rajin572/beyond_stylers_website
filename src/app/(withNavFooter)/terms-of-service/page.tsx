import LegalPageContent from "@/components/shared/LegalPageContent";
import { getLegalContent } from "@/service/StylistService/StylistServiceApi";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
    title: "Terms of Service",
    description:
        "Read the terms of service for using Beyond Styles — the platform for booking hair and beauty professionals.",
    path: "/terms-of-service",
});

const TermsOfServicePage = async () => {
    const res = await getLegalContent("termsCondition");
    const html: string = res?.data?.termsCondition ?? "<p>Content not available.</p>";

    return (
        <LegalPageContent
            type="terms"
            title="Terms &"
            highlight="Conditions"
            description="Please read our terms carefully before using our platform."
            html={html}
        />
    );
};

export default TermsOfServicePage;
