import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import StoreButtons from "@/components/common/store-buttons/store-buttons";
import { cn } from "@/lib/utils";

interface ShowcaseCardProps {
  tone: "light" | "dark";
  imageSide: "left" | "right";
  image: StaticImageData;
  imageAlt: string;
  imageClassName: string;
  title: string;
  text: string;
  badge?: ReactNode;
  extra?: ReactNode;
  background?: StaticImageData;
  spotlight?: boolean;
  glow?: "right" | "sides" | "none";
  showStores?: boolean;
  mutedText?: boolean;
  className?: string;
}

const circleGlow =
  "absolute top-1/2 size-[300px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]";

export default function ShowcaseCard({
  tone,
  imageSide,
  image,
  imageAlt,
  imageClassName,
  title,
  text,
  badge,
  extra,
  background,
  spotlight,
  glow = "right",
  showStores = true,
  mutedText,
  className,
}: ShowcaseCardProps) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        "relative flex h-auto w-full items-center rounded-3xl p-4 md:h-[80dvh] md:w-4/5 md:p-8",
        light ? "bg-white" : "bg-black",
        className,
      )}
    >
      {background && (
        <>
          <Image
            src={background}
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="rounded-[inherit] object-cover object-bottom"
          />
          <div aria-hidden className="absolute inset-0 rounded-[inherit] bg-black/30" />
        </>
      )}
      {glow === "right" && (
        <div aria-hidden className="absolute right-0 top-0 hidden h-full w-1/2 bg-glow/20 blur-3xl md:block" />
      )}
      {glow === "sides" && (
        <>
          <div aria-hidden className={cn(circleGlow, "-right-[10%]")} />
          <div aria-hidden className={cn(circleGlow, "-left-[10%]")} />
        </>
      )}
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-2 md:grid md:grid-cols-2 md:gap-0 md:px-6">
        <div className={cn("relative flex justify-center", imageSide === "left" ? "md:order-1" : "md:order-2")}>
          {spotlight && (
            <div
              aria-hidden
              className="absolute right-[-10%] top-1/2 hidden size-[450px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:block"
            />
          )}
          <Image
            src={image}
            alt={imageAlt}
            sizes="(min-width: 768px) 40vw, 80vw"
            className={cn("relative z-20", imageClassName)}
          />
        </div>
        <div className={cn("rounded-2xl p-4 md:p-8", imageSide === "left" ? "md:order-2" : "md:order-1")}>
          {badge && <div className="mb-4 flex justify-center md:mb-6 md:justify-start">{badge}</div>}
          <h2
            className={cn(
              "mb-3 text-xl font-bold md:mb-4 md:text-3xl lg:text-4xl",
              mutedText ? "text-white/75" : light ? "text-black" : "text-white",
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "mb-6 text-sm leading-relaxed md:mb-8",
              mutedText ? "text-white/75" : light ? "text-black" : "text-white/80",
            )}
          >
            {text}
          </p>
          {extra}
          {showStores && (
            <StoreButtons
              variant={light ? "light" : "dark"}
              downloadLabel
              className="justify-center px-0 md:justify-start"
            />
          )}
        </div>
      </div>
    </div>
  );
}