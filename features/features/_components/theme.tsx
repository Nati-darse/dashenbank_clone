import ShowcaseCard from "@/components/common/showcase-card/showcase-card";
import ThemeChips from "@/components/common/theme-chips/theme-chips";
import { themeBg, slide2pic } from "@/public/images";

export default function Theme() {
  return (
    <section id="theme" className="overflow-hidden">
        <ShowcaseCard
          tone="dark"
          imageSide="right"
          image={slide2pic}
          imageAlt="Dashen Super App in dark and light mode"
          imageClassName="h-auto w-[300px] object-contain md:h-[600px] md:w-[500px]"
          title="Theme control"
          text="Personalize your experience with Dashen Superapp by switching between Dark and Light modes anytime you want. Whether you prefer a sleek dark interface for night use or a bright, clean look for the day, you’re in full control. Your comfort, your style—just one tap away."
          extra={<ThemeChips />}
          background={themeBg}
          glow="sides"
          showStores={false}
          mutedText
          className="rounded-none md:h-auto md:w-full"
        />
    </section>
  );
}