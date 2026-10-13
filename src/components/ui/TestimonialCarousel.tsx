"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import GradientCard from "../shared/GradientCard";
import Container from "./Container";

const testimonials = [
    {
        id: 1,
        name: "Aaliyah Johnson",
        title: "Marketing Manager",
        avatar: AllImages.dummyProfile,
        quote:
            "Beyond Styles completely transformed my hair care journey. Found an amazing stylist who truly understands textured hair and made me feel beautiful!",
    },
    {
        id: 2,
        name: "Simone Clarke",
        title: "Entrepreneur",
        avatar: AllImages.dummyProfile,
        quote:
            "I've never felt so confident walking into a salon. The booking process was seamless and my stylist was absolutely incredible. Highly recommend!",
    },
    {
        id: 3,
        name: "Fatima Osei",
        title: "Creative Director",
        avatar: AllImages.dummyProfile,
        quote:
            "Finally a platform that celebrates natural hair. I found a specialist who knew exactly what my locs needed. This is the future of beauty booking.",
    },
    {
        id: 4,
        name: "Danielle Wright",
        title: "Nurse Practitioner",
        avatar: AllImages.dummyProfile,
        quote:
            "The verified professionals feature gave me so much confidence. My stylist's portfolio spoke for itself and the result exceeded all my expectations.",
    },
];

export default function TestimonialCarousel() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);

    const prev = () => {
        setDirection(-1);
        setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
    };
    const next = () => {
        setDirection(1);
        setCurrent((c) => (c + 1) % testimonials.length);
    };

    const t = testimonials[current];

    return (
        // <GradientCard from="#99FDFF44" to="#D1B3FF44">
        <section className="relative overflow-x-clip py-16 lg:py-20">
            <Container className="relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 items-center">

                    {/* Left — Header + Controls */}
                    <div>
                        <p className="text-secondary-color font-semibold text-xs md:text-sm uppercase tracking-widest mb-4">
                            TESTIMONIALS
                        </p>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-cagliari text-base-color leading-tight mb-2">
                            What Our Clients
                        </h2>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-cagliari text-secondary-color italic leading-tight mb-6">
                            Are Saying
                        </h2>
                        <p className="text-highlight text-sm sm:text-base leading-relaxed mb-10">
                            Here&apos;s what our community has to say about their experience.
                        </p>

                        {/* Arrows */}
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous testimonial"
                                className="w-11 h-11 rounded-full border border-base-color/20 flex items-center justify-center text-base-color hover:border-secondary-color hover:text-secondary-color transition-all duration-200"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next testimonial"
                                className="w-11 h-11 rounded-full bg-secondary-color flex items-center justify-center text-white hover:bg-secondary-color/80 transition-all duration-200"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Right — Active Testimonial */}
                    <div className="relative overflow-hidden lg:col-span-2">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={current}
                                custom={direction}
                                initial={{ opacity: 1, x: direction * 60 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: direction * -60 }}
                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                className="rounded-2xl p-5"
                            >
                                {/* Quote mark */}
                                <span className="text-secondary-color text-6xl font-cagliari leading-none select-none">
                                    &ldquo;
                                </span>

                                <p className="text-base-color text-base sm:text-lg leading-relaxed mt-2 mb-8">
                                    {t.quote}
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <Image
                                        src={t.avatar}
                                        alt={t.name}
                                        width={48}
                                        height={48}
                                        loading="lazy"
                                        className="rounded-full object-cover w-12 h-12 shrink-0"
                                    />
                                    <div>
                                        <p className="font-bold text-base-color text-sm sm:text-base">
                                            {t.name}
                                        </p>
                                        <p className="text-highlight text-xs sm:text-sm">
                                            {t.title}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Dot indicators */}
                        <div className="flex gap-2 mt-5 justify-end">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                    aria-current={i === current}
                                    className="h-6 min-w-6 flex items-center justify-center transition-all duration-300"
                                >
                                    <span
                                        className="h-2 rounded-full block transition-all duration-300"
                                        style={{
                                            width: i === current ? "22px" : "8px",
                                            background: i === current ? "#8B48FB" : "#d1d5db",
                                        }}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            </Container>
            <GradientCard bgClassName="absolute left-0 top-[30%] -translate-y-1/2 w-[50%] min-w-[280px] md:min-w-[400px] h-[150px] rounded-full z-0 blur-[60px] md:blur-[200px] border" from="#99FDFF" to="#D1B3FF" />
        </section>
        // </GradientCard>
    );
}
