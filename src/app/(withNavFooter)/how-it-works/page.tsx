import HowItWorksSection, { howItWorksSteps } from '@/components/HowItWorks/HowItWorksSection';
import JsonLd from '@/components/seo/JsonLd';
import { absoluteUrl } from '@/config/site';
import { breadcrumbJsonLd, buildMetadata, howToJsonLd } from '@/lib/seo';

const description =
    "How to book a hair or beauty appointment on Beyond Styles: browse stylists without signing in, book a time in minutes, and pay securely through Stripe.";

export const metadata = buildMetadata({
    title: "How to Book a Stylist",
    description,
    path: "/how-it-works",
});

const page = () => {
    return (
        <div>
            <JsonLd
                data={[
                    howToJsonLd({
                        name: "How to book a hair or beauty appointment on Beyond Styles",
                        description,
                        path: "/how-it-works",
                        steps: howItWorksSteps.map((step) => ({
                            name: step.title,
                            text: step.description,
                            image: absoluteUrl(step.image.src),
                        })),
                    }),
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "How it works", path: "/how-it-works" },
                    ]),
                ]}
            />
            <HowItWorksSection />
        </div>
    );
};

export default page;
