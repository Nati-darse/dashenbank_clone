import type { ReactNode } from "react";

export default function SectionIntro({ title, description }: { title: string; description: ReactNode }) {
  return (
    <div className="space-y-2 text-center md:text-left">
      <h2 className="text-2xl font-bold capitalize md:text-3xl">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}