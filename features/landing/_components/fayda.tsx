import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/common/reveal/reveal";
import { dashen3d, chain, faydaLogo } from "@/public/images";

const glow = "transition-all duration-300 group-hover:drop-shadow-[0_0_1px_var(--background)]";

export default function FlogofaydaLogoayda() {
  return (
    <section
      id="fayda"
      className="relative overflow-hidden bg-black bg-repeat px-6 py-12 bg-blend-overlay md:px-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute -right-[10%] top-1/2 size-[300px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]"
      />
      <div
        aria-hidden
        className="absolute -left-[10%] top-1/2 size-[300px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]"
      />
      <div className="group relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-8 md:flex-row md:gap-20">
        <Reveal className="mb-8 flex flex-row items-center gap-2 md:mb-0 md:gap-6">
          <Image
            src={faydaLogo}
            alt="Fayda digital ID"
            sizes="(min-width: 768px) 128px, 64px"
            className={`size-16 object-cover object-left md:size-30 ${glow}`}
          />
          <Image src={chain} alt="" className={`size-8  md:size-10 ${glow}`} />
          <Image
            src={dashen3d}
            alt="Dashen Bank"
            sizes="(min-width: 768px) 128px, 64px"
            className={`size-16 scale-[1.6] object-contain md:size-24 ${glow}`}
          />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4 text-center md:gap-6 md:text-left">
          <h2 className="text-3xl font-semibold leading-relaxed text-white md:text-5xl md:leading-snug">
            Link Your Dashen Bank <br className="hidden md:block" />
            Account with Your National ID <br className="hidden md:block" />
            (Fayda)
          </h2>
          <p className="text-xs text-white/75 md:text-sm">
            Use your Fayda digital ID to link and verify your Dashen Bank account from anywhere.
          </p>
          <div className="flex items-center justify-center md:justify-start">
            <div className="group/cta relative w-max overflow-hidden rounded-3xl">
              <Link
                href="/dashen-fayda"
                className="block w-max rounded-3xl bg-linear-to-r from-brand-light to-brand-dark px-6 py-3 text-white outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Link your Fayda
              </Link>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(-45deg,transparent_60%,rgba(255,255,255,0.5)_70%,transparent_100%)] bg-[length:250%_250%] bg-[position:-100%_-100%] bg-no-repeat transition-[background-position] duration-700 group-hover/cta:bg-[position:100%_100%] motion-reduce:transition-none"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}