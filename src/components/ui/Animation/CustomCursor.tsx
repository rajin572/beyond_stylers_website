"use client"
import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Dot - instant, no spring
    const dotX = useMotionValue(-100);
    const dotY = useMotionValue(-100);

    // Ring - smooth lag behind the dot
    const ringX = useSpring(cursorX, { damping: 25, stiffness: 200, mass: 0.8 });
    const ringY = useSpring(cursorY, { damping: 25, stiffness: 200, mass: 0.8 });

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            // Dot follows instantly
            dotX.set(e.clientX);
            dotY.set(e.clientY);

            // Ring follows with lag
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener("mousemove", moveCursor);

        return () => {
            window.removeEventListener("mousemove", moveCursor);

        };
    }, [cursorX, cursorY, dotX, dotY]);

    return (
        <>
            {/* Instant dot */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-secondary-color border border-primary-color"
                style={{
                    x: dotX,
                    y: dotY,
                    translateX: "-50%",
                    translateY: "-50%",
                    width: 9,
                    height: 9,
                }}
            />

            {/* Lagging ring */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-black"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    width: 20,
                    height: 20,
                    opacity: 1,
                    scale: 1,
                    backgroundColor: "#ffffff00",
                }}
                transition={{ duration: 0.15 }}
            />
        </>
    );
};

export default CustomCursor;