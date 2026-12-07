import Image from "next/image";
import Reveal from "@/components/common/reveal/reveal";
import { cn } from "@/lib/utils";
import { logo1, counterbg } from "@/public/images";
import CountUp from "./count-up";

const STATS = [
  { to: 2, decimals: 1, suffix: "M+", label: "Active Monthly Users" },
  { to: 1.8, decimals: 1, suffix: "B+", label: "Daily Transactions" },
  { to: 200, decimals: 0, suffix: "+", label: "Mini Apps" },
];

export default function Counter() {
  return (
    <section
      id="numbers-section"
      className="relative -mb-2 flex h-screen flex-col items-center justify-center md:h-[80vh] lg:h-screen"
    >
      <Image src={counterbg} alt="" aria-hidden fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex w-full flex-col items-center px-4 text-center">
          <Image
            src={logo1}
            alt="Dashen Bank Super App"
            className="mb-4 h-auto w-20 md:mb-6 md:w-24 lg:mb-8 lg:w-28"
          />
        <Reveal delay={0.05}>
          <h2 className="mb-6 text-3xl font-extrabold uppercase leading-tight text-gradient-title md:mb-10 md:text-4xl lg:mb-16">
            The Numbers Speak
            <br />
            For Themselves!
          </h2>
        </Reveal>
        <div className="grid w-full grid-cols-2 place-items-center gap-10 md:flex md:flex-row md:justify-center md:gap-8 lg:gap-16">
          {STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={0.1 + index * 0.1}
              className={cn("flex flex-col items-center gap-2 text-center", index === 2 && "col-span-2 md:col-span-1")}
            >
              <div className="mb-1 text-6xl font-black text-gradient-number md:mb-2 md:text-9xl">
                <CountUp to={stat.to} decimals={stat.decimals} suffix={stat.suffix} />
              </div>
              <div className="text-xs font-normal text-white/75 md:text-sm lg:text-base z-10">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}