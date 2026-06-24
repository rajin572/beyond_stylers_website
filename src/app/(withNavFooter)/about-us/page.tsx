import AboutUsSection from '@/components/AboutUs/AboutUsSection';
import { getCategories } from '@/service/StylistService/StylistServiceApi';
import { ICategory } from '@/types';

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
