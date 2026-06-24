import React, { Suspense } from "react";
import Container from "../ui/Container";
import SectionBanner from "../ui/SectionBanner";
import ReuseSearchWithFiltre from "../ui/Form/ReuseSearchWithFiltre";
import LooksCard from "../ui/Cards/LooksCard";
import ReusePagination, { IMeta } from "../ui/ReusePagination";
import { ICategory } from "@/types";

interface Props {
    categories: ICategory[];
    meta: IMeta | null;
}

const ChooseLooks = ({ categories, meta }: Props) => {
    return (
        <section>
            <SectionBanner
                title="Choose your"
                highlight="favorite Portfolio"
                wrapTitles={false}
                description="We'll personalize recommendations and filters for you."
            />
            <Container className="relative min-h-[80vh] pb-10 z-10 -mt-15">
                <ReuseSearchWithFiltre />

                {!categories?.length ? (
                    <p className="text-center text-gray-500 py-16">No categories found.</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 mt-8">
                        {categories.map((cat) => (
                            <LooksCard key={cat?._id} look={cat} />
                        ))}
                    </div>
                )}

                {meta && (
                    <Suspense>
                        <ReusePagination meta={meta} />
                    </Suspense>
                )}
            </Container>
        </section>
    );
};

export default ChooseLooks;
