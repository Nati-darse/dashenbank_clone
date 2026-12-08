import Image from "next/image";
import { cn } from "@/lib/utils";
import { appstore, googleplay } from "@/public/images";

const STORES = [
  {
    name: "Google Play",
    href: "https://play.google.com/store/search?q=dashen%20superapp&c=apps",
    icon: googleplay,
  },
  {
    name: "App Store",
    href: "https://apps.apple.com/us/app/dashen-superapp/id6670182870",
    icon: appstore,
  },
];

interface StoreButtonsProps {
  className?: string;
  variant?: "light" | "dark";
  downloadLabel?: boolean;
}

export default function StoreButtons({ className, variant = "light", downloadLabel = false }: StoreButtonsProps) {
  return (
    <div className={cn("flex items-center justify-center gap-3 p-2 drop-shadow-sm", className)}>
      {STORES.map((store) => (
        <a
          key={store.name}
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Download Dashen Super App on ${store.name}`}
          className={cn(
            "relative flex items-center justify-center rounded-3xl px-6 py-2 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70",
            variant === "light"
              ? "bg-white text-foreground hover:bg-white/90"
              : "bg-white/10 text-white hover:bg-white/15",
          )}
        >
          <Image src={store.icon} alt="" className="size-6" />
          {downloadLabel ? (
            <>
              <span className="ml-2 hidden whitespace-nowrap text-sm md:inline">Download on {store.name}</span>
              <span className="ml-2 whitespace-nowrap text-sm md:hidden">{store.name}</span>
            </>
          ) : (
            <span className="ml-2 whitespace-nowrap text-sm">{store.name}</span>
          )}
        </a>
      ))}
    </div>
  );
}