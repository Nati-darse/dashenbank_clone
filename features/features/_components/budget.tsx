import Image from "next/image";
import { budgetReview, budgetSetup, budgetTrack } from "@/public/images";
import BudgetScroller from "./budget-scroller";
import SectionIntro from "../../../components/common/section/intro-section";

const STEPS = [
  {
    title: "setup",
    text: "Create spending categories and limits that fit your lifestyle. Dashen Bank Super App makes budgeting simple and intuitive.",
    image: budgetSetup,
    alt: "Add category screen of the Dashen Super App",
  },
  {
    title: "Track",
    text: "See every transaction in real time. Dashen Bank Super App keeps your money visible across all categories.",
    image: budgetTrack,
    alt: "Select budget screen of the Dashen Super App",
  },
  {
    title: "Review",
    text: "Visual charts show your spending patterns. Dashen Bank Super App makes financial decisions easy.",
    image: budgetReview,
    alt: "Budget history screen of the Dashen Super App",
  },
];

export default function Budget() {
  return (
    <section id="budget" className="relative overflow-x-clip bg-background md:min-h-screen">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-corner-glow" />
      <div className="relative">
        <BudgetScroller
          header={
            <SectionIntro
              title="Budgeting Made Easy"
              description={
                <>
                  Help users manage their money effortlessly with instant transfers, clear{" "}
                  <br className="hidden md:block" />
                  budgeting, and easy payments—all in one place.
                </>
              }
            />
          }
        >
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="flex min-w-[85%] flex-col gap-2 rounded-3xl bg-white p-6 md:min-w-0 md:flex-1"
            >
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="pb-4 text-sm text-muted-foreground">{step.text}</p>
              <div className="rounded-2xl bg-glow/20 p-4">
                <div className="rounded-3xl bg-white/30 p-3">
                  <div className="overflow-hidden rounded-2xl">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      sizes="(min-width: 768px) 340px, 85vw"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </BudgetScroller>
      </div>
    </section>
  );
}