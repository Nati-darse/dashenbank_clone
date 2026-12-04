import Image from "next/image";
import Reveal from "@/components/common/reveal/reveal";
import { hero, herophones } from "@/public/images";

export default function Hero() {
  return (
    <section className="relative z-10 -mt-30 flex min-h-screen w-full flex-col">
       <Image src={hero} alt="" aria-hidden fill preload quality={90} sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-hero via-hero-mid to-background opacity-85" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent"
      />
      <div className="relative mt-56 flex flex-1 flex-col items-center justify-center px-4 pb-6 text-center sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Reveal>
             <p className="text-lg font-bold uppercase  leading-tight text-white sm:text-xl md:text-2xl lg:text-3xl">
              Dashen Bank Super App
            </p>
          </Reveal>
          <Reveal duration={1}>
            <h1 className="mt-2 text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Secure, fast, and easy
            </h1>
          </Reveal>
          <Reveal duration={2.5} delay={1.5}>
            <p className="mt-4 px-2 text-sm leading-relaxed text-white/90 sm:px-8">
              Secure, fast banking in Dashen Bank Super App.
              <br />
              Check balances, transfer funds, pay bills—all in one simple place.
            </p>
          </Reveal>
        </div>
      </div>
      <Reveal duration={4.1} delay={2.5} className="relative mt-4 flex w-full justify-center pb-8 sm:mt-8">
        <Image
          src={herophones}
          alt="Dashen Bank Super App screens: e-commerce, home and card"
          preload
          quality={90}
          sizes="(min-width: 1280px) 576px, (min-width: 1024px) 512px, 100vw"
          className="w-full object-contain px-6 md:px-0 lg:max-w-lg xl:max-w-xl"
        />
      </Reveal>
    </section>
  );
}