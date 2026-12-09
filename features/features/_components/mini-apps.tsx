import Image from "next/image";
import { miniAppsShowcase } from "@/public/images";

export default function MiniApps() {
  return (
    <section id="miniapps" className="relative overflow-hidden bg-black py-8 md:min-h-screen">
      <div
        aria-hidden
        className="absolute -right-[10%] top-1/2 size-[300px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]"
      />
      <div
        aria-hidden
        className="absolute -left-[10%] top-1/2 size-[300px] -translate-y-1/2 rounded-full bg-glow/70 blur-[200px] md:size-[450px]"
      />
      <div className="relative flex flex-col items-center justify-center gap-4 p-12 px-4 text-center md:px-0">
          <h2 className="bg-linear-to-b from-white to-brand-dark bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
            200+ <br />
            MINI APPS
          </h2>
        <div className="flex w-full items-center justify-center">
          <Image
            src={miniAppsShowcase}
            alt="A selection of Dashen Super App mini apps"
            sizes="(min-width: 768px) 750px, 100vw"
            className="h-auto w-full max-w-[750px]"
          />
        </div>
          <p className="max-w-xl text-sm text-white/75 md:text-base">
            From booking services to paying bills and shopping online, Dashen Superapp brings you 200+ mini apps
            designed to simplify every part of your daily life. One app, endless possibilities.
          </p>
      </div>
    </section>
  );
}