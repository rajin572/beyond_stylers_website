"use client";

import { useAnimatedCount } from "@/hook/useAnimatedCount";

interface AnimatedCountProps {
    target: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
    decimals?: number;
    delay?: number;
    once?: boolean; // true = animate only first time | false = animate every time it enters view
    className?: string;
}

export function AnimatedCount({
    target,
    suffix = "",
    prefix = "",
    duration = 2,
    decimals = 0,
    delay = 0,
    once = true,
    className = "",
}: AnimatedCountProps) {
    const { ref, displayValue } = useAnimatedCount({
        target,
        duration,
        decimals,
        delay,
        once,
    });

    return (
        <span
            ref={ref as React.RefObject<HTMLSpanElement>}
            className={className}
            style={{ display: "inline-block", minWidth: "1ch" }}
        >
            {prefix}
            {displayValue}
            {suffix}
        </span>
    );
}