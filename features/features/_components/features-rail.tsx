"use client";

import { Fragment, useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useReducedMotion } from "motion/react";
import {
  ChartPie,
  Grip,
  LayoutGrid,
  MessageCircleMore,
  Palette,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { faydaLogo } from "@/public/images";

type RailItem = { id: string; label: string } & ({ image: StaticImageData } | { Icon: LucideIcon });

const ITEMS: RailItem[] = [
  { id: "digital-onboarding", label: "Digital OnBoarding", image: faydaLogo },
  { id: "miniapps", label: "Mini Apps", Icon: LayoutGrid },
  { id: "budget", label: "Budgeting", Icon: ChartPie },
  { id: "ecommerce", label: "E-commerce", Icon: ShoppingCart },
  { id: "chatting", label: "Chatting", Icon: MessageCircleMore },
  { id: "offline-banking", label: "USSD", Icon: Grip },
  { id: "theme", label: "Theme", Icon: Palette },
];

export default function FeaturesRail() {
  const [active, setActive] = useState(ITEMS[0].id);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    ITEMS.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Feature sections"
      className="fixed bottom-20 right-4 z-50 hidden flex-col items-center gap-1 rounded-3xl border border-white/30 bg-white/20 p-4 shadow-lg backdrop-blur-md md:flex"
    >
      {ITEMS.map((item, index) => {
        const isActive = active === item.id;

        return (
          <Fragment key={item.id}>
            {index > 0 && <div className="mx-auto h-4 w-px border-l border-dashed border-gray-400/60" />}
            <a
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={isActive ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
              }}
              className={cn(
                "group relative flex size-8 items-center justify-center rounded-full bg-white/80 shadow-md outline-none transition-all duration-300 hover:bg-white focus-visible:ring-2 focus-visible:ring-ring",
                isActive ? "scale-150" : "hover:scale-110",
              )}
            >
              <div className="z-10 flex size-6 items-center justify-center transition-transform group-hover:scale-110">
                {"image" in item ? (
                  <Image src={item.image} alt="" className="size-full rounded-full object-cover object-left" />
                ) : (
                  <item.Icon className="size-5 text-hero" strokeWidth={1.75} aria-hidden />
                )}
              </div>
              <div className="pointer-events-none absolute right-full mr-3 -translate-x-2 whitespace-nowrap rounded-lg border border-white/50 bg-white/95 px-3 py-2 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100">
                <span className="text-sm font-medium text-gray-800">{item.label}</span>
              </div>
            </a>
          </Fragment>
        );
      })}
    </nav>
  );
}