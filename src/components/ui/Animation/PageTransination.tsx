"use client"
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const stepCount = 7;

const StairOverlay = () => {
    return (
        <motion.div
            className="h-screen w-full fixed overflow-hidden z-20 pointer-events-none"
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="h-full w-full flex">
                {Array.from({ length: stepCount }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="h-full bg-secondary-color"
                        style={{ width: `${100 / stepCount}%` }}
                        variants={{
                            initial: { scaleY: 0, originY: 0 },
                            animate: {
                                scaleY: [0, 1, 1, 0],
                                originY: [0, 0, 1, 1],
                                transition: {
                                    duration: 1,
                                    delay: (stepCount - 1 - i) * 0.05,
                                    times: [0, 0.3, 0.6, 1],
                                    ease: "easeInOut",
                                },
                            },
                            exit: { scaleY: 0 },
                        }}
                    />
                ))}
            </div>
        </motion.div>
    );
};

const PageTransition = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();

    return (
        <div>
            <AnimatePresence mode="wait">
                <StairOverlay key={pathname} />
            </AnimatePresence>

            <AnimatePresence mode="wait">
                <motion.div
                    key={pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { delay: 0.8, duration: 0.4 } }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default PageTransition;