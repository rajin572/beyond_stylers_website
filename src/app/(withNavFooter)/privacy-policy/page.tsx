import LegalPageContent from "@/components/shared/LegalPageContent";
import { getLegalContent } from "@/service/StylistService/StylistServiceApi";

export const metadata = {
    title: "Privacy Policy",
    description:
        "Read the Beyond Styles privacy policy to understand how we collect, use, and protect your personal data.",
    alternates: { canonical: "/privacy-policy" },
};

const PrivacyPolicyPage = async () => {
    const res = await getLegalContent("privacyPolicy");
    const html: string = res?.data?.privacyPolicy ?? "<p>Content not available.</p>";

    return (
        <LegalPageContent
            type="privacy"
            title="Privacy"
            highlight="Policy"
            description="Learn how we collect, use, and protect your personal information."
            html={html}
        />
    );
};

export default PrivacyPolicyPage;
