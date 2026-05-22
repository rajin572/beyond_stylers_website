"use client"
import React, { useRef, useState, useCallback, useLayoutEffect, useEffect } from "react"
import {
    useScroll,
    useTransform,
    useSpring,
    motion
} from "framer-motion"

interface SmoothScrollProps {
    children: React.ReactNode
}

const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [pageHeight, setPageHeight] = useState(0)

    const resizePageHeight = useCallback((entries: ResizeObserverEntry[]) => {
        for (const entry of entries) {
            setPageHeight(entry.contentRect.height)
        }
    }, [])

    useLayoutEffect(() => {
        const resizeObserver = new ResizeObserver(resizePageHeight)
        if (scrollRef.current) {
            resizeObserver.observe(scrollRef.current)
        }
        return () => resizeObserver.disconnect()
    }, [scrollRef, resizePageHeight])

    const { scrollY } = useScroll()
    const transform = useTransform(scrollY, [0, pageHeight], [0, -pageHeight])
    const physics = { damping: 20, mass: 0.5, stiffness: 55 }
    const spring = useSpring(transform, physics)

    // ─── Hash anchor fix ───────────────────────────────────────
    // Since content is position:fixed, native hash scrolling doesn't work.
    // We intercept clicks on anchor links and hash changes, find the target
    // element's offsetTop inside scrollRef, then scroll window to that position.
    const scrollToHash = useCallback((hash: string) => {
        if (!hash || !scrollRef.current) return;
        const id = hash.replace('#', '');
        const target = scrollRef.current.querySelector(`#${id}`) as HTMLElement | null;
        if (!target) return;

        // offsetTop relative to the scrollRef container
        let offsetTop = 0;
        let el: HTMLElement | null = target;
        while (el && el !== scrollRef.current) {
            offsetTop += el.offsetTop;
            el = el.offsetParent as HTMLElement | null;
        }

        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        // Handle initial hash on load
        if (window.location.hash) {
            // Wait for layout to settle
            setTimeout(() => scrollToHash(window.location.hash), 100);
        }

        // Intercept all anchor clicks with hash hrefs
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a[href*="#"]') as HTMLAnchorElement | null;
            if (!anchor) return;

            const url = new URL(anchor.href, window.location.href);
            // Only intercept same-page hash links
            if (url.pathname !== window.location.pathname) return;
            if (!url.hash) return;

            e.preventDefault();
            // Push to history so back button works
            window.history.pushState(null, '', url.hash);
            scrollToHash(url.hash);
        };

        // Handle browser back/forward with hash
        const handleHashChange = () => {
            scrollToHash(window.location.hash);
        };

        document.addEventListener('click', handleClick);
        window.addEventListener('hashchange', handleHashChange);

        return () => {
            document.removeEventListener('click', handleClick);
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, [scrollToHash]);
    // ───────────────────────────────────────────────────────────

    return (
        <>
            <motion.div
                ref={scrollRef}
                style={{
                    y: spring,
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    overflow: "hidden",
                    willChange: "transform",
                }}
            >
                {children}
            </motion.div>
            <div style={{ height: pageHeight }} />
        </>
    )
}

export default SmoothScroll