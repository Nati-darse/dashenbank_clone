import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import StoreButtons from "@/components/common/store-buttons/store-buttons";
import { cn } from "@/lib/utils";

interface ShowcaseSceneProps {
  tone: "light" | "dark";
  imageSide: "left" | "right";
  image: StaticImageData;
  imageAlt: string;
  imageClassName: string;
  badge?: ReactNode;
  title: string;
  text: string;
  extra?: ReactNode;
  background?: StaticImageData;
  spotlight?: boolean;
}

export default function ShowcaseScene({
  tone,
  imageSide,
  image,
  imageAlt,
  imageClassName,
  badge,
  title,
  text,
  extra,
  background,
  spotlight,
}: ShowcaseSceneProps) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        "relative flex h-auto w-full items-center rounded-3xl p-4 md:h-[80dvh] md:w-4/5 md:p-8",
        light ? "bg-white" : "bg-black",
      )}
    >
      {background && (
        <>
          <Image src={background} alt="" aria-hidden fill sizes="80vw" className="rounded-3xl object-cover object-bottom" />
          <div aria-hidden className="absolute inset-0 rounded-3xl bg-black/30" />
        </>
      )}
      <div aria-hidden className="absolute right-0 top-0 hidden h-full w-1/2 bg-glow/30 blur-3xl md:block" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-2 md:grid md:grid-cols-2 md:gap-0 md:px-6">
        <div className={cn("relative flex justify-center", imageSide === "left" ? "md:order-1" : "md:order-2")}>
          {spotlight && (
            <div
              aria-hidden
              className="absolute right-[-10%] top-1/2 hidden size-[450px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:block"
            />
          )}
          <Image src={image} alt={imageAlt} sizes="(min-width: 768px) 40vw, 80vw" className={cn("relative z-20", imageClassName)} />
        </div>
        <div className={cn("rounded-2xl p-4 md:p-8", imageSide === "left" ? "md:order-2" : "md:order-1")}>
          <div className="mb-4 flex justify-center md:mb-6 md:justify-start">{badge}</div>
          <h2
            className={cn(
              "mb-3 text-xl font-bold md:mb-4 md:text-3xl lg:text-4xl",
              light ? "text-black" : "text-white",
            )}
          >
            {title}
          </h2>
          <p className={cn("mb-6 text-sm leading-relaxed md:mb-8", light ? "text-black" : "text-white/80")}>{text}</p>
          {extra}
          <StoreButtons
            variant={light ? "light" : "dark"}
            downloadLabel
            className="justify-center px-0 md:justify-start"
          />
        </div>
      </div>
    </div>
  );
}