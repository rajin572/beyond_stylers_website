import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "../ui/Container";

/**
 * Phone-friendly stand-in for `blur-[200px]` on section-sized gradient layers:
 * no filter, just the top/bottom edges faded to transparent. Pair with `md:blur-[200px]`.
 */
export const MOBILE_SOFT_EDGE =
    "max-md:blur-none max-md:rounded-none max-md:[mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)]";

type GradientType = "linear" | "radial" | "conic";
type GradientDirection = "to-t" | "to-b" | "to-l" | "to-r" | "to-tl" | "to-tr" | "to-bl" | "to-br";

const directionMap: Record<GradientDirection, string> = {
    "to-t": "to top",
    "to-b": "to bottom",
    "to-l": "to left",
    "to-r": "to right",
    "to-tl": "to top left",
    "to-tr": "to top right",
    "to-bl": "to bottom left",
    "to-br": "to bottom right",
};

interface GradientCardProps {
    from: string;
    via?: string;
    to: string;
    type?: GradientType;
    direction?: GradientDirection; // named direction
    angle?: number;                // custom angle in deg (overrides direction)
    className?: string;
    bgClassName?: string;
    children?: ReactNode;
    withContainer?: boolean;
}

const buildGradient = (
    type: GradientType,
    from: string,
    to: string,
    via?: string,
    direction?: GradientDirection,
    angle?: number
): string => {
    const stops = via ? `${from}, ${via}, ${to}` : `${from}, ${to}`;

    switch (type) {
        case "radial":
            return `radial-gradient(circle at center, ${stops})`;
        case "conic": {
            const conicAngle = angle ?? 135;
            return `conic-gradient(from ${conicAngle}deg at center, ${stops})`;
        }
        case "linear":
        default: {
            // angle takes priority over direction
            const linearDir = angle !== undefined
                ? `${angle}deg`
                : direction
                    ? directionMap[direction]
                    : "135deg";
            return `linear-gradient(${linearDir}, ${stops})`;
        }
    }
};

const GradientCard = ({
    from,
    via,
    to,
    type = "linear",
    direction,
    angle,
    className,
    bgClassName,
    children,
    withContainer = true,
}: GradientCardProps) => {
    const gradientStyle = buildGradient(type, from, to, via, direction, angle);

    // A 200px CSS blur makes the browser paint a filter layer ~600px larger than the
    // element on every side. On a laptop that's fine; on iPhone Safari a section-sized
    // layer exhausts GPU memory and whole sections render blank while scrolling.
    // Below `md` large layers therefore skip the filter and use a cheap edge mask that
    // gives the same "fades into the page" look. Callers that pass their own blur-*
    // class (small blobs, `blur-none` icons) are left untouched.
    const hasOwnBlur = /(^|\s)(\S+:)?blur-/.test(bgClassName ?? "");

    const BgBlur = (
        <div
            className={cn(
                "absolute h-full w-full rounded-4xl pointer-events-none",
                !hasOwnBlur && `md:blur-[200px] ${MOBILE_SOFT_EDGE}`,
                bgClassName
            )}
            style={{ background: gradientStyle }}
        />
    );

    if (!children) return <>{BgBlur}</>;

    if (withContainer) {
        return (
            <div className={cn("relative bg-transparent!", className)}>
                {BgBlur}
                <Container className="z-10 bg-transparent!">{children}</Container>
            </div >
        );
    }

    return (
        <div className={cn("relative bg-transparent!", className)}>
            {BgBlur}
            <div className="relative z-10 bg-transparent! w-full">{children}</div>
        </div>
    );
};

export default GradientCard;