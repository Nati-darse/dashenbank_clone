import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import {
  slide1pic,
  slide2pic,
  logo1,
  eCommerce,
  faydaLogo,
  slide3pic,
  themeBg,
    chat,
  slide4pic,
} from "@/public/images";
import ShowcaseScene from "./showcase-scene";

function Avatars() {
  return (
    <div className="flex -space-x-3">
      <span className="relative flex size-12 shrink-0 overflow-hidden rounded-full border-4 border-white md:size-16">
        <Image src={faydaLogo} alt="Fayda" className="size-full rounded-full object-cover" />
      </span>
      <span className="relative flex size-12 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white md:size-16">
        <Image src={logo1} alt="Dashen Bank" className="size-full rounded-full object-contain" />
      </span>
    </div>
  );
}
function ThemeChips() {
  return (
    <div className="mb-6 flex justify-center gap-2 md:mb-8 md:justify-start">
      {[
        { label: "Light Mode", icon: Sun, className: "bg-white/50" },
        { label: "Dark Mode", icon: Moon, className: "bg-white/20" },
      ].map(({ label, icon: Icon, className }) => (
        <div
          key={label}
          className={`flex flex-col gap-2 rounded-2xl border-b-4 border-white/40 px-4 py-3 text-white backdrop-blur-sm md:px-6 ${className}`}
        >
          <Icon className="size-4 md:size-6" aria-hidden />
          <p className="text-xs text-white/75 md:text-sm">{label}</p>
        </div>
      ))}
    </div>
  );
}

const SCENES = [
  {
    id: "account",
    tone: "light",
    imageSide: "left",
    image: slide1pic,
    imageAlt: "Dashen Super App account opening screens",
    imageClassName: "h-auto w-full max-w-sm md:max-h-[70dvh] md:max-w-[800px] object-contain",
    badge: <Avatars />,
    title: "Create a bank account at the comfort of your home!",
    text: "Dashen Bank Super App makes opening an account simple. Use your Fayda Digital ID to verify your identity from anywhere. Once approved, enjoy immediate access to secure transfers, account management, payments, and all essential banking services in one trusted app.",
  },
  {
    id: "theme",
    tone: "dark",
    imageSide: "right",
    image: slide2pic,
    imageAlt: "Dashen Super App in light and dark themes",
    imageClassName: "h-auto w-full max-w-xs md:max-h-[70dvh] md:max-w-[500px] object-contain",
    title: "Make it yours, light or dark",
    text: "Switch between a light and a dark look to match your mood and your surroundings, so the app stays easy on your eyes at any time of the day.",
    extra: <ThemeChips />,
    background: themeBg,
  },
  {
    id: "merchants",
    tone: "light",
    imageSide: "left",
    image: slide3pic,
    imageAlt: "Dashen Super App merchants screen",
    imageClassName: "h-auto w-full max-w-xs md:max-h-[70dvh] md:max-w-[400px] object-contain",
    badge: <Image src={eCommerce} alt="" />,
    title: "Browse, Shop, and Pay from Your Favorite Merchants",
    text: "Dashen Bank Super App connects you to your favorite stores and services directly inside the app. Browse partner merchants, explore products and offers, and pay securely without switching between apps. From everyday shopping to essential services, everything you need stays connected in one secure, convenient platform.",
  },
  {
    id: "chat",
    tone: "dark",
    imageSide: "right",
    image: slide4pic,
    imageAlt: "Dashen Super App chat screens",
    imageClassName: "h-auto w-full max-w-xs md:max-h-[70dvh] md:max-w-[400px] object-contain",
    badge: <Image src={chat} alt="" className="size-16 object-contain" />,
    title: "Chat, Share, and Connect with Friends In-App",
    text: "Stay in touch without leaving Dashen Superapp—send messages, share payment confirmations, and keep conversations flowing with friends all within the app. Quick, secure, and convenient, it’s the easiest way to stay connected while managing your finances at the same time.",
    spotlight: true,
  },
] as const;

export default function Showcase() {
  return (
    <section id="showcase" className="bg-background">
      <div className="flex flex-col items-center gap-8 px-4 py-8 md:block md:px-0 md:py-0">
        {SCENES.map((scene, index) => (
          <div
            key={scene.id}
            style={{ top: index * 20 }}
            className="flex w-full justify-center md:sticky md:h-screen md:items-center"
          >
            <ShowcaseScene {...scene} />
          </div>
        ))}
      </div>
    </section>
  );
}