import Image from "next/image";
import { cn } from "@/lib/utils";
import { appstore, googleplay } from "@/public/images";

const STORES = [
  {
    name: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.dashen.dashensuperapp&hl=en",
    icon: googleplay,
  },
  {
    name: "App Store",
    href: "https://apps.apple.com/us/app/dashen-superapp/id6670182870",
    icon: appstore,
  },
];

export default function StoreButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {STORES.map((store) => (
        <a
          key={store.name}
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Download Dashen Super App on ${store.name}`}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white px-5 text-base font-medium text-navy outline-none transition-colors duration-300 hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:transition-none"
        >
          <Image src={store.icon} alt="" className="size-7 object-contain" />
          {store.name}
        </a>
      ))}
    </div>
  );
}
