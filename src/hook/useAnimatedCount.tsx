"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

interface UseAnimatedCountOptions {
    target: number;
    duration?: number;
    decimals?: number;
    delay?: number;
    once?: boolean; // true = animate only first time | false = animate every time it enters view
}

export function useAnimatedCount({
    target,
    duration = 2,
    decimals = 0,
    delay = 0,
    once = true,
}: UseAnimatedCountOptions) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once, amount: 0.5 });
    const [displayValue, setDisplayValue] = useState((0).toFixed(decimals));
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (isInView) {
            // if once=true, skip if already animated
            if (once && hasAnimated.current) return;
            hasAnimated.current = true;

            const controls = animate(0, target, {
                duration,
                delay,
                ease: "easeOut",
                onUpdate(value) {
                    setDisplayValue(value.toFixed(decimals));
                },
            });

            return () => controls.stop();
        } else {
            // element left the viewport — reset so it animates again next time
            if (!once) {
                hasAnimated.current = false;
                setDisplayValue((0).toFixed(decimals));
            }
        }
    }, [isInView, target, duration, decimals, delay, once]);

    return { ref, displayValue };
}