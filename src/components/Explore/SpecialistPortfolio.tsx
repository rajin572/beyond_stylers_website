"use client";

import ReuseImageGallery from "../ui/ReuseImageGallery";
import { AllImages } from "../../../public/assets/AllImages";

const portfolioImages = [
    { id: 1, image: AllImages.model1, alt: "Portfolio 1" },
    { id: 2, image: AllImages.model2, alt: "Portfolio 2" },
    { id: 3, image: AllImages.model3, alt: "Portfolio 3" },
    { id: 4, image: AllImages.model4, alt: "Portfolio 4" },
    { id: 5, image: AllImages.model5, alt: "Portfolio 5" },
    { id: 6, image: AllImages.model6, alt: "Portfolio 6" },
    { id: 7, image: AllImages.model7, alt: "Portfolio 7" },
    { id: 8, image: AllImages.model8, alt: "Portfolio 8" },
    { id: 9, image: AllImages.model9, alt: "Portfolio 9" },
];

const SpecialistPortfolio = () => {
    return (
        <div className="py-10">
            <ReuseImageGallery
                items={portfolioImages.map((img) => ({ ...img, type: "preview" as const }))}
                columns={4}
                withContainer={false}
                className="!py-0"
            />
        </div>
    );
};

export default SpecialistPortfolio;
