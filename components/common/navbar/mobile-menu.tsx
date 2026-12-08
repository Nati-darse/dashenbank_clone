"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV_ITEMS, isActivePath } from "@/components/common/navbar/nav-links";
import StoreButtons from "@/components/common/store-buttons/store-buttons";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { logo1, mobilebg } from "@/public/images";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="inline-flex size-20 items-center justify-center rounded-md text-navy outline-none focus-visible:ring-2 focus-visible:ring-hero/50 xl:hidden"
      >
        <Menu className="size-10" aria-hidden />
      </SheetTrigger>
      <SheetContent className="w-80 max-w-none gap-0 overflow-hidden border-0 bg-hero p-0 text-white sm:max-w-none [&>button]:right-6 [&>button]:top-6 [&>button]:text-white [&>button]:opacity-100 [&>button_svg]:size-6">
        <Image src={mobilebg} alt="" aria-hidden fill sizes="320px" className="object-cover" />
        <SheetHeader className="relative flex-row items-center border-b border-white/20 p-6">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation and app download links</SheetDescription>
          <Image src={logo1} alt="Dashen Bank Super App" className="size-10" />
        </SheetHeader>
        <nav aria-label="Mobile" className="relative space-y-1 px-6 py-2">
          {NAV_ITEMS.map((item, index) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${index * 100}ms` }}
                className={cn(
                  "block animate-in rounded-xl px-4 py-5 text-2xl font-base outline-none transition-transform duration-300 fade-in-0 slide-in-from-right-4 fill-mode-both hover:translate-x-2 focus-visible:ring-2 focus-visible:ring-white/70",
                  active ? "bg-white/20 text-white" : "text-white/80 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <StoreButtons className="relative px-4" />
      </SheetContent>
    </Sheet>
  );
}