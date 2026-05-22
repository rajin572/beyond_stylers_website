"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import Image, { StaticImageData } from "next/image";

const CARD_WIDTH = 200;
const GAP = 50;
const ITEM_WIDTH = CARD_WIDTH + GAP;

const ParallaxMarquee = ({
    items,
    direction = 1,
    baseVelocity = 2.5,
    draggable = false,  // ← new prop, drag only works when true
}: {
    items: (string | StaticImageData)[];
    direction?: number;
    baseVelocity?: number;
    draggable?: boolean;
}) => {
    const x = useMotionValue(0);
    const isPaused = useRef(false);
    const isDragging = useRef(false);
    const dragStartX = useRef(0);
    const dragStartMotionX = useRef(0);
    const lastDragX = useRef(0);
    const dragVelocity = useRef(0);
    const totalWidth = items.length * ITEM_WIDTH;

    const wrap = (val: number) =>
        ((val % totalWidth) + totalWidth) % totalWidth - totalWidth;

    useAnimationFrame((_, delta) => {
        if (isPaused.current || isDragging.current) return;

        if (Math.abs(dragVelocity.current) > 0.5) {
            x.set(wrap(x.get() + dragVelocity.current));
            dragVelocity.current *= 0.92;
            return;
        }

        dragVelocity.current = 0;
        const moveBy = direction * baseVelocity * (delta / 1000) * 60;
        x.set(wrap(x.get() + moveBy));
    });

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!draggable) return;
        isDragging.current = true;
        dragStartX.current = e.clientX;
        dragStartMotionX.current = x.get();
        lastDragX.current = e.clientX;
        dragVelocity.current = 0;
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging.current) return;
        dragVelocity.current = e.clientX - lastDragX.current;
        lastDragX.current = e.clientX;
        x.set(wrap(dragStartMotionX.current + (e.clientX - dragStartX.current)));
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        if (!draggable) return;
        isDragging.current = true;
        dragStartX.current = e.touches[0].clientX;
        dragStartMotionX.current = x.get();
        lastDragX.current = e.touches[0].clientX;
        dragVelocity.current = 0;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging.current) return;
        dragVelocity.current = e.touches[0].clientX - lastDragX.current;
        lastDragX.current = e.touches[0].clientX;
        x.set(wrap(dragStartMotionX.current + (e.touches[0].clientX - dragStartX.current)));
    };

    const handleTouchEnd = () => {
        isDragging.current = false;
    };

    const tripled = [...items, ...items, ...items];

    return (
        <div
            className="overflow-hidden relative select-none"
            onMouseEnter={() => (isPaused.current = true)}
            onMouseLeave={() => {
                isPaused.current = false;
                if (isDragging.current) handleMouseUp();
            }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ cursor: draggable ? (isDragging.current ? "grabbing" : "grab") : "default" }}
        >
            <motion.div
                className="flex items-center"
                style={{
                    x,
                    width: `${totalWidth * 3}px`,
                    gap: `${GAP}px`,
                }}
            >
                {tripled.map((src, i) => (
                    <motion.div
                        key={i}
                        className="flex-shrink-0 pointer-events-none"
                        style={{ width: CARD_WIDTH, height: 150 }}
                        whileHover={{ scale: draggable ? 1.06 : 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    >
                        <Image
                            src={src}
                            alt="partner logo"
                            width={1000}
                            height={1000}
                            fetchPriority='high'
                            priority={true}
                            className="object-contain w-full h-full"
                            draggable={false}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default ParallaxMarquee;