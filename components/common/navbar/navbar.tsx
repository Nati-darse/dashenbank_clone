"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import Container from "@/components/common/container/container";
import StoreButtons from "@/components/common/store-buttons/store-buttons";
import { cn } from "@/lib/utils";
import { logo1 } from "@/public/images";
import MobileMenu from "./mobile-menu";
import NavLinks from "./nav-links";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full transition-colors duration-300 bg-transparent",
        // scrolled ? "bg-hero/80 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute py-4 inset-0 bg-[radial-gradient(circle_at_left_bottom,rgba(57,107,219,0.2)_0%,transparent_50%),radial-gradient(circle_at_right_top,rgba(57,107,219,0.2)_0%,transparent_50%)]"
      />
      <Container className="relative flex h-20  items-center justify-between gap-4">
        <Link href="/" className="z-10 shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white/70">
          <Image src={logo1} alt="Dashen Bank Super App" preload className="h-auto w-16" />
        </Link>
        <NavLinks />
        <StoreButtons className="hidden xl:flex" />
        <MobileMenu />
      </Container>
    </header>
  );
}