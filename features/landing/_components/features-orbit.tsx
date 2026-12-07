"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  phoneMidnight,
  budgetTracker,
  chatBanking,
  microFinance,
  mobileTopup,
  requestMoney,
  schedulePayments,
  sendToOtherBank,
  sendToWallet,
} from "@/public/images";

const RADIUS = 250;
const LOOP = 7; 

const LINE_START = 0.02; 
const LINE_STEP = 0.25 / LOOP; 
const LINE_DRAW = 0.5 / LOOP; 

const CARD_EXIT = 0.72;
const EXIT_END = 0.82;

const LINE_REST = { strokeDashoffset: 250 };
const LINE_SHOWN = { strokeDashoffset: 0 };

const CHIP_REST = {
  filter: "grayscale(100%)",
  opacity: 0.6,
  scale: 1,
  y: 0,
};

const CHIP_SHOWN = {
  filter: "grayscale(0%)",
  opacity: 1,
  scale: 1,
  y: 0,
};

const CHIPS = [
  { label: "Request Money", icon: requestMoney },
  { label: "Budget Tracker", icon: budgetTracker },
  { label: "Schedule Payments", icon: schedulePayments },
  { label: "Mobile Topup", icon: mobileTopup },
  { label: "Send To Other Bank", icon: sendToOtherBank },
  { label: "Chat Banking", icon: chatBanking },
  { label: "Send To Wallet", icon: sendToWallet },
  { label: "Micro Finance", icon: microFinance },
].map((chip, index) => {
  const angle = (index * Math.PI) / 7;

  return {
    ...chip,
    cx: (RADIUS * Math.cos(angle)).toFixed(1),
    cy: (RADIUS * Math.sin(angle)).toFixed(1),
    x2: (400 + RADIUS * Math.cos(angle)).toFixed(1),
    y2: (200 - RADIUS * Math.sin(angle)).toFixed(1),
  };
});

function getTiming(index: number) {
  const start = LINE_START + index * LINE_STEP;
  const end = start + LINE_DRAW;

  return {
    start,
    end,
    bounceEnd: end + 0.025,
    settle: end + 0.05,
  };
}

function getLineLoop(index: number) {
  const { start, end } = getTiming(index);

  return {
    animate: { strokeDashoffset: [250, 250, 0, 0, 250, 250, 250] },
    times: [0, start, end, CARD_EXIT, EXIT_END, 0.9, 1],
  };
}

function getChipLoop(index: number) {
  const { end, bounceEnd, settle } = getTiming(index);

  return {
    animate: {
      filter: [
        "grayscale(100%)",
        "grayscale(100%)",
        "grayscale(0%)",
        "grayscale(0%)",
        "grayscale(0%)",
        "grayscale(100%)",
        "grayscale(100%)",
      ],
      opacity: [0.6, 0.6, 1, 1, 1, 0.6, 0.6],
      scale: [1, 1, 1.1, 1, 1, 1, 1],
      y: [0, 0, -12, 0, 0, 0, 0],
    },
    times: [0, end, bounceEnd, settle, CARD_EXIT, EXIT_END, 1],
  };
}

export default function FeaturesOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduceMotion = useReducedMotion();

  const play = inView && !reduceMotion;

  const loopTransition = (times: number[]) =>
    play
      ? {
          duration: LOOP,
          times,
          repeat: Infinity,
          ease: "linear" as const,
        }
      : { duration: 0.4 };

  return (
    <div
      ref={ref}
      className="relative flex h-[430px] w-full items-center justify-center"
    >
      <svg
        aria-hidden
        viewBox="0 0 800 400"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {CHIPS.map((chip, index) => {
          const loop = getLineLoop(index);

          return (
            <motion.line
              key={chip.label}
              x1={400}
              y1={200}
              x2={chip.x2}
              y2={chip.y2}
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray={250}
              className="stroke-brand-mid"
              initial={LINE_REST}
              animate={
                reduceMotion ? LINE_SHOWN : play ? loop.animate : LINE_REST
              }
              transition={loopTransition(loop.times)}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0">
        {CHIPS.map((chip, index) => {
          const loop = getChipLoop(index);

          return (
            <motion.div
              key={chip.label}
              style={{
                left: `calc(50% + ${chip.cx}px)`,
                top: `calc(50% - ${chip.cy}px)`,
              }}
              className="absolute z-10 flex w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center rounded-xl border border-gray-100 bg-white p-1 pb-2 shadow-lg transition-colors hover:border-blue-100"
              initial={CHIP_REST}
              animate={
                reduceMotion ? CHIP_SHOWN : play ? loop.animate : CHIP_REST
              }
              transition={loopTransition(loop.times)}
            >
              <div className="mb-2 flex size-10 items-center justify-center">
                <Image src={chip.icon} alt="" />
              </div>

              <span className="text-center text-xs font-medium leading-tight text-gray-800">
                {chip.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <Image
        src={phoneMidnight}
        alt="Dashen Super App home screen"
        width={340}
        height={600}
        className="absolute left-[55%] top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 drop-shadow-2xl"
      />
    </div>
  );
}