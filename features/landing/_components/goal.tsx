import Image, { type StaticImageData } from "next/image";
import Reveal from "@/components/common/reveal/reveal";
import { connectedPeople, goal, man, simplifyLife } from "@/public/images";

interface GoalCard {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
}

const CARDS: GoalCard[] = [
  {
    title: "Empower Financial Freedom",
    text: "Dashen Bank Super App brings budgeting, account management, and secure payments together so you can make confident choices about your money without complexity or confusion.",
    image: man,
    alt: "Smiling man in a blue sweater with arms crossed",
  },
  {
    title: "Simplify Daily Life",
    text: "Dashen Bank Super App makes checking balances, paying bills, and transferring funds quick and intuitive, so you spend less time managing money and more time living your life.",
    image: simplifyLife,
    alt: "Woman using her phone with partner service logos around her",
  },
  {
    title: "Connect People and Services",
    text: "Dashen Bank Super App links your financial needs with everyday services like payments and transfers, so everything you rely on stays connected in a single, secure platform.",
    image: connectedPeople,
    alt: "Two people looking at a phone together",
  },
];

export default function Goal() {
  return (
    <section id="ourGoal" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      <div
        aria-hidden
        className="absolute left-0 top-1/2 size-96 -translate-y-1/2 rounded-full bg-glow/40 blur-[100px]"
      />
      <div aria-hidden className="absolute bottom-0 right-0 size-96 rounded-full bg-glow/40 blur-[100px]" />
      <div className="relative flex max-w-6xl flex-col items-center px-4 py-16 text-center text-white">
        <Reveal className="mb-6">
          <Image src={goal} alt="" className="size-20" />
        </Reveal>
        <Reveal delay={0.05} className="mb-16">
          <h2 className="mb-6 text-4xl font-black uppercase text-gradient-title md:text-6xl">What’s our goal?</h2>
          <p className="mx-auto max-w-2xl text-sm text-white/75 md:text-xl">
            Carry Dashen Super App with you wherever you go. Our mobile app provides a smooth and secure banking
            experience.
          </p>
        </Reveal>
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {CARDS.map((card, index) => (
            <Reveal key={card.title} delay={0.1 + index * 0.1} className="flex">
              <div className="group/card relative grid w-full cursor-pointer place-items-center overflow-hidden rounded-3xl">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(-30deg,transparent_60%,gray_70%,transparent_100%)] bg-[length:300%_300%] bg-[position:-100%_-100%] bg-no-repeat transition-[background-position] duration-[1100ms] group-hover/card:bg-[position:100%_100%] motion-reduce:transition-none"
                />
                <div className="flex h-full w-full flex-col rounded-3xl bg-white/10 p-6">
                  <h3 className="mb-4 text-center text-lg font-bold uppercase text-white">{card.title}</h3>
                  <p className="mb-2 flex-grow text-center text-sm leading-relaxed text-white/75">{card.text}</p>
                  <div className="h-auto w-full overflow-hidden rounded-2xl">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}