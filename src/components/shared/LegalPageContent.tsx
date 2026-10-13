import Container from "@/components/ui/Container";
import GradientCard from "./GradientCard";
import { IoDocumentTextOutline, IoShieldCheckmarkOutline } from "react-icons/io5";

interface Props {
    title?: string;
    highlight?: string;
    description: string;
    html: string;
    type: "terms" | "privacy";
}

const LegalPageContent = ({ description, html, type }: Props) => {
    const Icon = type === "privacy" ? IoShieldCheckmarkOutline : IoDocumentTextOutline;
    const label = type === "privacy" ? "Privacy & Security" : "Legal Agreement";

    return (
        <div>
            {/* <SectionBanner title={title} highlight={highlight} description={description} /> */}

            <div className="relative pt-6 py-25 lg:py-35 overflow-hidden">
                {/* Background blobs */}
                <GradientCard
                    bgClassName="absolute -left-20 top-0 w-[260px] h-[260px] md:w-[500px] md:h-[500px] rounded-full z-0 blur-[60px] md:blur-[160px] opacity-40"
                    from="#99FDFF"
                    to="#D1B3FF"
                />
                <GradientCard
                    bgClassName="absolute -right-20 bottom-0 w-[220px] h-[220px] md:w-[400px] md:h-[400px] rounded-full z-0 blur-[60px] md:blur-[160px] opacity-30"
                    from="#D1B3FF"
                    to="#99FDFF"
                />

                <Container className="relative z-10">
                    <div className="">

                        {/* Section label */}
                        <div className="flex items-center gap-3 mb-10">
                            <div
                                className="flex items-center gap-2 px-4 py-2 rounded-full border"
                                style={{ background: "linear-gradient(135deg, #99FDFF18, #D1B3FF28)", borderColor: "#8b48fb33" }}
                            >
                                <Icon size={14} className="text-secondary-color" />
                                <span className="text-secondary-color text-xs font-semibold uppercase tracking-widest">{label}</span>
                            </div>
                            <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, #8b48fb33, transparent)" }} />
                        </div>

                        {/* Main content card */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-secondary-color/10 border border-secondary-color/10">
                            {/* Gradient top stripe */}
                            <div
                                className="h-1.5 w-full"
                                style={{ background: "linear-gradient(90deg, #99FDFF, #8b48fb 50%, #D1B3FF)" }}
                            />

                            {/* Card body */}
                            <div className="bg-white">
                                {/* Inner header */}
                                <div
                                    className="px-5 sm:px-12 lg:px-16 py-5 border-b border-gray-100 flex items-center gap-3"
                                    style={{ background: "linear-gradient(135deg, #f8f9ff, #fdf6ff)" }}
                                >
                                    <div
                                        className="p-2.5 rounded-xl"
                                        style={{ background: "linear-gradient(135deg, #99FDFF40, #D1B3FF40)" }}
                                    >
                                        <Icon size={18} className="text-secondary-color" />
                                    </div>
                                    <p className="text-xs text-gray-400">Beyond Styles · Effective {new Date().getFullYear()}</p>
                                </div>

                                {/* Content body */}
                                <div className="px-5 sm:px-12 lg:px-16 py-10 lg:py-14">
                                    <div
                                        className="pl-5 border-l-2 border-secondary-color/30 mb-8 text-sm text-gray-500 leading-relaxed italic"
                                    >
                                        {description} Please read this document carefully.
                                    </div>

                                    <div dangerouslySetInnerHTML={{ __html: html }} />
                                </div>

                                {/* Card footer */}
                                <div className="px-5 sm:px-12 lg:px-16 py-6 bg-gray-50/60 border-t border-gray-100 flex items-center justify-between gap-4 flex-wrap">
                                    <p className="text-xs text-gray-400">
                                        © {new Date().getFullYear()} Beyond Styles. All rights reserved.
                                    </p>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-secondary-color/40" />
                                        <div className="w-1.5 h-1.5 rounded-full bg-secondary-color/60" />
                                        <div className="w-1.5 h-1.5 rounded-full bg-secondary-color" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom divider */}
                        <div className="flex items-center justify-center gap-3 mt-12">
                            <div className="h-px w-20 bg-secondary-color/20" />
                            <div className="w-2 h-2 rounded-full bg-secondary-color/40" />
                            <div className="h-px w-20 bg-secondary-color/20" />
                        </div>
                    </div>
                </Container>
            </div>
        </div>
    );
};

export default LegalPageContent;
