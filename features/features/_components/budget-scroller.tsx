"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export default function BudgetScroller({ header, children }: { header: ReactNode; children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const reduceMotion = useReducedMotion();
  const pinned = !reduceMotion;

  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => setDistance(Math.max(0, track.scrollWidth - track.clientWidth));
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{ "--pin": pinned ? `${distance}px` : "0px" } as CSSProperties}
      className="max-md:h-[calc(100vh+var(--pin))]"
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 md:gap-8 md:py-16",
          pinned && "max-md:sticky max-md:top-0 max-md:min-h-screen",
        )}
      >
        {header}
        <motion.div
          ref={trackRef}
          style={{ x: pinned ? x : 0 }}
          className={cn(
            "flex flex-row items-stretch gap-4 md:transform-none!",
            !pinned && "max-md:snap-x max-md:overflow-x-auto",
          )}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}