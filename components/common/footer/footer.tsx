import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { logo1 } from "@/public/images";

const linkClass = "text-sm text-foreground transition-colors hover:text-brand-light";


function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 p-1 md:p-2 lg:p-3">
      <h3 className="mb-2 text-sm font-normal uppercase text-muted-foreground md:mb-4">{title}</h3>
      {children}
    </div>
  );
}

function LinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-2 md:gap-4">
      {links.map((link) => (
        <Link key={link.label} href={link.href} className={linkClass}>
          {link.label}
        </Link>
      ))}
    </div>
  );
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "FAQ", href: "/faq-questions" },
  { label: "Blogs", href: "/blogs" },
  { label: "Loan FAQ", href: "/loan-faq" },
];

const HOME_LINKS = [
  { label: "Hero", href: "/" },
  { label: "Status", href: "/#Counter" },
  { label: "Our Goals", href: "/#ourGoal" },
];

const FEATURE_LINKS = [
  [
    { label: "Digital Onboarding", href: "/features#digital-onboarding" },
    { label: "Mini Apps", href: "/features#miniapps" },
    { label: "Budgeting", href: "/features#budget" },
    { label: "Our Goals", href: "/#ourGoal" },
  ],
  [
    { label: "E-Commerce", href: "/features#ecommerce" },
    { label: "Chatting", href: "/features#chatting" },
    { label: "USSD", href: "/features#offline-banking" },
    { label: "Theme Control", href: "/features#theme" },
  ],
];

const RESOURCE_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-condition" },
];

export default function Footer() {
  return (
    <footer className="relative flex flex-col gap-4 overflow-hidden bg-background p-3 pt-8 md:gap-6 md:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-corner-glow" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-2 md:flex-row md:gap-4 md:px-0">
        <div className="md:w-[25%]">
          <Link href="/" className="z-10 mb-4 flex items-center gap-3">
            <Image src={logo1} alt="Dashen Bank Super App" className="size-16 md:size-20" />
          </Link>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Empowering your everyday banking experience with innovation, reliability, and trust—Dashen Bank Super App
            is committed to shaping the future of digital finance, delivering convenient, secure, and transformative
            banking solutions for individuals and businesses across Ethiopia.
          </p>
        </div>
        <div className="flex w-full  flex-wrap items-start justify-between gap-4 md:w-[75%] md:gap-2 lg:gap-4">
          <Column title="Quick Links">
            <LinkList links={QUICK_LINKS} />
          </Column>
          <Column title="Home">
            <LinkList links={HOME_LINKS} />
          </Column>
          <Column title="Feature">
            <div className="flex gap-3 md:gap-4 lg:gap-6">
              {FEATURE_LINKS.map((links) => (
                <LinkList key={links[0].label} links={links} />
              ))}
            </div>
          </Column>
          <Column title="Resources">
            <LinkList links={RESOURCE_LINKS} />
          </Column>
          <Column title="Contact">
            <div className="flex flex-col gap-2 md:gap-4">
              <a href="tel:+25911575827" className={linkClass}>
                +251911575827
              </a>
              <a href="tel:6333" className={linkClass}>
                6333
              </a>
              <a href="mailto:info@dashenbanksc.com" className={linkClass}>
                info@dashenbanksc.com
              </a>
            </div>
          </Column>
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-2 pt-3 md:px-0 md:pt-4">
        <p className="text-sm text-muted-foreground">© 2025 — Copyright</p>
      </div>
    </footer>
  );
}