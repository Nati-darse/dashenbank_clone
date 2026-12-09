import Image from "next/image";
import { featuresPageBg } from "@/public/images";

export default function FeaturesHero() {
  return (
    <section className="relative -mt-20 min-h-screen">
      <Image
        src={featuresPageBg}
        alt=""
        aria-hidden
        fill
        preload
        quality={90}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left_center,rgba(57,107,219,0.33)_0%,transparent_60%),radial-gradient(circle_at_right_center,rgba(57,107,219,0.33)_0%,transparent_60%)]"
      />
      <div aria-hidden className="absolute inset-0 bg-background/85" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-black">
          <h1 className="text-center text-4xl font-extrabold leading-tight md:text-6xl ">
            The powerful <br />
            Features that makes <br />
            <span className="bg-linear-to-b from-black to-brand-light bg-clip-text text-transparent">
              Dashen (A) Superapp
            </span>
          </h1>
          <p className="max-w-lg text-center text-base leading-relaxed text-muted-foreground">
            The powerful features that make Dashen a true Superapp—bringing banking, shopping, and communication
            together into one seamless experience designed to simplify and enhance everyday life.
          </p>
      </div>
    </section>
  );
}