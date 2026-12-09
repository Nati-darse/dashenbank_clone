import Image from "next/image";
import { offlineBanking } from "@/public/images";

export default function OfflineBanking() {
  return (
    <section
      id="offline-banking"
      className="relative flex min-h-screen items-start justify-center px-4 pt-20 md:items-center md:justify-end md:pr-8 md:pt-0"
    >
      <Image
        src={offlineBanking}
        alt="Smiling man using his phone in the countryside"
        fill
        quality={85}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 flex max-w-md flex-col items-center pb-16 pr-16 text-center text-white md:items-end md:pb-0 md:text-right">
          <h2 className="mb-2 text-3xl font-normal md:mb-4 md:text-6xl">Offline Banking</h2>
          <p className="mb-4 text-3xl font-normal md:mb-6 md:text-6xl">USSD</p>
          <p className="mb-4 max-w-sm text-sm leading-relaxed text-white md:mb-6">
            Stay connected to your finances even without internet access. With Dashen Superapp’s USSD service, you can
            check balances, transfer money, and make payments anytime, anywhere—no data needed. Banking made truly
            accessible for everyone.
          </p>
          <div className="rounded px-4 py-2 text-6xl font-bold text-gradient-number md:text-9xl">*675#</div>
      </div>
    </section>
  );
}