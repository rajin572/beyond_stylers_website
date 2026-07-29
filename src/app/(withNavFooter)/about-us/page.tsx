import AboutUsSection from '@/components/AboutUs/AboutUsSection';
import { getCategories } from '@/service/StylistService/StylistServiceApi';
import { ICategory } from '@/types';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
    title: "About Us",
    description:
        "Learn about Beyond Styles — our mission to connect you with verified, top-rated hair and beauty professionals across the UK.",
    path: "/about-us",
});

const AboutUsPage = async () => {
    const res = await getCategories(1, undefined, 3);
    const categories: ICategory[] = res?.data?.categories ?? [];

    return (
        <div>
            <AboutUsSection categories={categories} />
        </div>
    );
};

export default AboutUsPage;
