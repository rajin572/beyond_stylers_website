import LegalPageContent from "@/components/shared/LegalPageContent";
import { getLegalContent } from "@/service/StylistService/StylistServiceApi";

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
