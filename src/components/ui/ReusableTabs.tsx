"use client";
import { cn } from "@/lib/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PendingBar from "@/components/shared/PendingBar";
import TabContentLoader from "@/components/shared/TabContentLoader";
import React, { useEffect, useLayoutEffect, useOptimistic, useRef, useState, useTransition } from "react";

type Tab<T extends string> = {
  label: string;
  value: T;
  disabled?: boolean;
  content: React.ReactNode;
};

type ReusableTabsProps<T extends string> = {
  tabs: Tab<T>[];
  activeTab: T;
  align?: "left" | "center" | "right";
  resetPage?: boolean;
  tabContentStyle?: string;
  tabName?: string;
  variant?: "default" | "bordered";
};

// Breathing room around the tight text measurement, so the pill hugs the label.
const PILL_PADDING_X = 8;

const ReusableTabs = <T extends string>({
  tabs,
  activeTab,
  align = "center",
  resetPage = false,
  tabContentStyle = "",
  tabName = "tab",
  variant = "default",
}: ReusableTabsProps<T>) => {
  const tabRowRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState({ offset: 0, width: 0 });
  // Don't animate the very first placement (it would grow out of width 0).
  const [animate, setAnimate] = useState(false);
  const [isPending, startTransition] = useTransition();

  // The URL (and so `activeTab`) only changes after the server has re-rendered the
  // page, which on a phone/slow API can take seconds. Reflect the tap immediately and
  // let React fall back to the real value once the navigation settles.
  const [shownTab, setShownTab] = useOptimistic<T, T>(activeTab, (_current, next) => next);

  const searchParams = useSearchParams();
  const pathName = usePathname();
  const router = useRouter();
  const { replace } = router;

  // Position the pill under the shown tab. Uses layout offsets (relative to the
  // scrolling row), so it needs no scroll listener and no per-frame work.
  useLayoutEffect(() => {
    const row = tabRowRef.current;
    if (!row) return;

    const measure = () => {
      const el = row.querySelector<HTMLElement>(`[data-tab-value="${shownTab}"]`);
      if (!el) return;
      setIndicator({
        offset: el.offsetLeft - PILL_PADDING_X,
        width: el.offsetWidth + PILL_PADDING_X * 2,
      });
    };

    measure();

    // Local web fonts can swap in after first paint and change label widths.
    document.fonts?.ready?.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [shownTab]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // On narrow screens the row scrolls sideways — keep the shown tab in view.
  useEffect(() => {
    const row = tabRowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const el = row.querySelector<HTMLElement>(`[data-tab-value="${shownTab}"]`);
    if (!el) return;
    row.scrollTo({
      left: el.offsetLeft + el.offsetWidth / 2 - row.clientWidth / 2,
      behavior: "smooth",
    });
  }, [shownTab]);

  const justifyClass =
    align === "left"
      ? "justify-start"
      : align === "right"
        ? "justify-end"
        : "justify-center";

  const handleTabChange = (value: T) => {
    if (value === shownTab) return;

    const params = new URLSearchParams(searchParams);
    params.set(tabName, value);
    if (resetPage) {
      params.set("page", "1");
      params.delete("search");
    }

    startTransition(() => {
      setShownTab(value);
      replace(`${pathName}?${params.toString()}`, { scroll: false });
    });
  };

  const isBordered = variant === "bordered";

  return (
    <div className="w-full h-fit pt-2 overflow-hidden">
      <div className={`w-full flex ${justifyClass}`}>
        <div
          ref={tabRowRef}
          role="tablist"
          className={cn(
            "scrollbar-thin scrollbar-thumb-[#8B48FB] scrollbar-track-gray-200 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.1)] p-1 rounded-xl flex gap-2 relative overflow-x-auto max-w-full",
            !isBordered && "bg-primary-color"
          )}
        >
          {tabs.map((tab) => {
            const isActive = shownTab === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={tab.disabled || false}
                onClick={() => handleTabChange(tab.value)}
                className="px-4 z-10 py-1.5 rounded-md bg-transparent font-medium text-sm sm:text-base disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer text-nowrap touch-manipulation select-none"
              >
                {/* data-tab-value sits on the text itself (not the padded button) so the
                    pill measures and hugs only the label — no extra padding around it. */}
                <span
                  data-tab-value={tab.value}
                  className={cn(
                    "relative inline-block transition-colors duration-200",
                    isBordered
                      ? isActive
                        ? "text-[#8B48FB]"
                        : "text-[#707070]"
                      : isActive
                        ? "text-white"
                        : "text-[#8B48FB]"
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
          <div
            aria-hidden
            className={cn(
              "absolute left-0 bottom-1 top-1 z-0 pointer-events-none",
              isBordered
                ? "border-b-2 border-secondary-color"
                : "rounded-md bg-secondary-color"
            )}
            style={{
              transform: `translateX(${indicator.offset}px)`,
              width: `${indicator.width}px`,
              transition: animate ? "transform 250ms ease, width 250ms ease" : "none",
              willChange: "transform, width",
            }}
          />
        </div>
      </div>

      {/* Top bar + pill: visible wherever the user has scrolled to */}
      <PendingBar pending={isPending} />

      <div aria-busy={isPending} className={cn("mt-10", tabContentStyle)}>
        {/* While the server fetches the newly chosen tab, show a spinner in the content
            area instead of leaving the previous tab's content (which looks frozen). */}
        {isPending ? (
          <TabContentLoader />
        ) : (
          tabs.find((tab) => tab.value === activeTab)?.content
        )}
      </div>
    </div>
  );
};

export default ReusableTabs;
