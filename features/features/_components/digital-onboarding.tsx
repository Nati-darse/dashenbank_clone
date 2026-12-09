import Image from "next/image";
import Reveal from "@/components/common/reveal/reveal";
import { onboardingFayda, onboardingPhone, onboardingWoman } from "@/public/images";
import SectionIntro from "../../../components/common/section/intro-section";

const STEPS = [
  {
    title: "Create an Account using Fayda",
    text: "Use your Fayda digital ID to verify and open a Dashen Bank account instantly. No branch visits needed.",
    image: onboardingFayda,
    alt: "Fayda and Dashen Bank logos",
  },
  {
    title: "Get Approved and start Banking",
    text: "Once verified, enjoy immediate access to the full Dashen Bank Super App experience accounts, transfers, payments, and more.",
    image: onboardingWoman,
    alt: "Woman using Dashen Super App on her sofa",
  },
];

export default function DigitalOnboarding() {
  return (
    <section id="digital-onboarding" className="bg-background py-8 md:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 md:gap-8">
        <SectionIntro
          title="Digital Onboarding"
          description={
            <>
              Help users manage their money effortlessly with instant transfers, clear{" "}
              <br className="hidden md:block" />
              budgeting, and easy payments—all in one place.
            </>
          }
        />
        <div className="flex flex-col items-stretch gap-4 md:flex-row md:gap-8">
          <div className="w-full overflow-hidden rounded-3xl md:flex-1">
            <Image
              src={onboardingPhone}
              alt="Dashen Super App virtual account screen with the Open Account With Fayda button"
              sizes="(min-width: 768px) 560px, 100vw"
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="flex w-full snap-x flex-row gap-3 overflow-x-auto [scrollbar-width:none] md:flex-1 md:flex-col md:gap-2 md:overflow-visible">
            {STEPS.map((step) => (
              <div key={step.title} className="min-w-full snap-start md:min-w-0">
                <div className="flex h-full flex-col gap-3 rounded-2xl bg-white p-4 md:gap-4 md:rounded-3xl">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold uppercase md:text-xl">{step.title}</h3>
                    <p className="text-xs text-muted-foreground md:text-sm">{step.text}</p>
                  </div>
                  <Image src={step.image} alt={step.alt} sizes="(min-width: 768px) 520px, 100vw" className="h-auto w-full" />
                </div>
               </div> 
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}