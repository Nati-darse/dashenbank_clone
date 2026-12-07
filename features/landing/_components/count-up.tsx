"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

interface CountUpProps {
  to: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

export default function CountUp({ to, decimals = 0, suffix = "", duration = 2 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once:false , margin: "0px 0px -10% 0px" });

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;

    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        node.textContent = `${value.toFixed(decimals)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, to, decimals, suffix, duration]);

  return (
    <span aria-label={`${to}${suffix}`}>
      <span ref={ref} aria-hidden>
        {`0${suffix}`}
      </span>
    </span>
  );
}