import Image from "next/image";
import Reveal from "@/components/common/reveal/reveal";
import {chattingPhone,chattingConversations, chattingPayments,  chattingRequest, chattingSecure ,
 } from "@/public/images";
import SectionIntro from "../../../components/common/section/intro-section";

const CARDS = [
  {
    title: "Send and Receive Payments Instantly",
    text: "Transfer money directly through chat in just a few taps. Whether it’s splitting a bill or sending cash to a friend, it’s fast, easy, and secure.",
    icon: chattingPayments,
  },
  {
    title: "Secure and Private Communication",
    text: "Every message and transaction is protected with advanced encryption, ensuring your conversations and financial details remain completely confidential.",
    icon: chattingSecure,
  },
  {
    title: "Seamless Conversations",
    text: "Stay connected with friends right inside Dashen Superapp. Chat, share updates, and manage your finances—all without switching apps.",
    icon: chattingConversations,
  },
  {
    title: "Request Money Effortlessly",
    text: "Need to collect payments? Simply send a request in chat and get notified once it’s received. No account numbers, no extra steps—just instant confirmation.",
    icon: chattingRequest,
  },
];

function Column({ cards, delay }: { cards: typeof CARDS; delay: number }) {
  return (
    <div className="flex w-full flex-col gap-2 md:w-auto md:gap-4">
      {cards.map((card, index) => (
        <Reveal key={card.title} delay={delay + index * 0.1}>
          <div className="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm">
            <Image src={card.icon} alt="" className="size-20 object-contain" />
            <h3 className="text-lg font-semibold">{card.title}</h3>
            <p className="max-w-md text-sm text-muted-foreground">{card.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Chatting() {
  return (
    <section id="chatting" className="relative min-h-screen bg-background py-8 md:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-corner-glow" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 md:gap-8">
        <SectionIntro
          title="In-App Chatting"
          description={
            <>
              Help users manage their money effortlessly with instant transfers, clear <br />
              budgeting, and easy payments—all in one place.
            </>
          }
        />
        <div className="flex flex-col items-center justify-between gap-2 md:flex-row md:gap-6">
          <Column cards={CARDS.slice(0, 2)} delay={0} />
          <Reveal delay={0.1} className="hidden md:flex">
            <Image
              src={chattingPhone}
              alt="In-app chatting interface showing a money request and a payment"
              className="h-auto w-[300px] rounded-2xl shadow-lg"
            />
          </Reveal>
          <Column cards={CARDS.slice(2)} delay={0.1} />
        </div>
      </div>
    </section>
  );
}