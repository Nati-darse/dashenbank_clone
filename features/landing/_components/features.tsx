import Image, { type StaticImageData } from "next/image";
import Reveal from "@/components/common/reveal/reveal";
import SectionHeader from "@/components/common/section-header/section-header";
import { cn } from "@/lib/utils";
import { banking, budgeting, eCommerce, inAppChatting, phoneEverything } from "@/public/images";
import FeaturesOrbit from "./features-orbit";

interface FeatureCardData {
  title: string;
  text: string;
  icon: StaticImageData;
}

const CARDS: FeatureCardData[] = [
  {
    title: "Banking",
    icon: banking,
    text: "From opening accounts to managing cards and tracking expenses, Dashen Bank Super App brings the full banking experience to your fingertips. Every interaction is simplified so checking balances, paying bills, and moving money feels effortless and fits around your lifestyle, not the other way around.",
  },
  {
    title: "Budgeting",
    icon: budgeting,
    text: "Every transaction becomes an insight. Set spending limits, review your money flow, and track where every birr goes. Dashen Bank Super App gives you clear control over your finances so you can stay ahead of your spending and plan with confidence instead of wondering where your money went.",
  },
  {
    title: "In-App Chatting",
    icon: inAppChatting,
    text: "Keep conversations and confirmations together in one secure thread. Share payment details, send receipts, and stay connected without leaving the app. Dashen Bank Super App makes banking chats feel as simple and natural as everyday messaging, so you always have the full picture right where you need it.",
  },
  {
    title: "E-Commerce",
    icon: eCommerce,
    text: "Browse partner stores, shop online, and pay securely—all from inside Dashen Bank Super App. No need to jump between apps or websites when you want to buy what you need. With integrated payments and the same security you trust for banking, your shopping experience stays connected and simple.",
  },
];

function FeatureCard({ card, className }: { card: FeatureCardData; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex flex-col gap-2 overflow-hidden rounded-2xl bg-white p-4 md:gap-1 md:rounded-3xl md:p-6",
        className,
      )}
    >
      <Image src={card.icon} alt="" />
      <h3 className="mt-3 text-lg font-semibold md:mt-4 md:text-xl">{card.title}</h3>
      <p className="mt-3 text-xs leading-5 text-black/50 hover:text-black/70 md:mt-4 md:text-sm md:leading-6">
        {card.text}
      </p>
    </div>
  );
}

export default function Features() {
  const [banking, budgeting, chatting, shop] = CARDS;

  return (
    <section id="features">
      <div className="hidden min-h-screen flex-col items-center justify-center bg-background px-6 py-12 md:flex">
        <SectionHeader
          title={
            <>
              Experience the convenience of making multiple <br />
              payments with one app.
            </>
          }
          href="/features"
          linkLabel="See All Features"
          className="mb-16 mt-16"
          titleClassName="text-4xl font-semibold leading-snug"
        />
        <div className="flex w-full max-w-6xl gap-6">
          <div className="flex-2 overflow-hidden rounded-3xl">
            <div className="relative w-full bg-linear-to-b from-white to-surface-tint">
              <div className="mb-12 p-3 text-start">
                <h3 className="mt-3 text-lg font-semibold text-foreground md:mt-4 md:text-xl">
                  Get Everything You Need in One App
                </h3>
                <p className="mt-3 text-xs leading-5 text-black/50 md:mt-4 md:text-sm md:leading-6">Dashen Super App</p>
              </div>
              <FeaturesOrbit />
            </div>
            </div>
          <div className="flex flex-1 flex-col gap-4">
              <FeatureCard card={banking} className="flex-1" />
              <FeatureCard card={budgeting} className="flex-1" />
          </div>
        </div>
        <div className="mb-16 mt-6 grid w-full max-w-6xl grid-cols-3 gap-4">
            <FeatureCard card={chatting} className="flex-1" />
            <FeatureCard card={shop} className="flex-1 col-span-2 flex" />
        </div>
      </div>

      <div className="mb-20 min-h-screen bg-background py-8 md:hidden">
        <SectionHeader
          title="Experience the convenience of making multiple payments with one app."
          href="/features"
          linkLabel="See All Features"
          className="mb-8 px-4 "
          titleClassName="text-xl font-semibold leading-snug"
        />
        <Reveal className="mb-8 h-64 w-full px-4">
          <Image
            src={phoneEverything}
            alt="Dashen Super App features"
            className="h-full w-full rounded-2xl object-cover"
          />
        </Reveal>
        <div className="flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {CARDS.map((card) => (
            <div key={card.title} className="flex h-[260px] w-60 shrink-0 snap-start items-stretch">
              <div className="flex w-full flex-col gap-2 rounded-2xl bg-white p-3 shadow-sm">
                <div className="flex size-10 items-center justify-center rounded-xl bg-background">
                  <Image src={card.icon} alt="" className="size-6 object-contain" />
                </div>
                <h3 className="mt-2 text-base font-semibold">{card.title}</h3>
                <p className="line-clamp-6 text-xs leading-5 text-gray-600">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}