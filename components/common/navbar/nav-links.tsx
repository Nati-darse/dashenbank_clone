"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "FAQ", href: "/faq-questions" },
  { label: "Blogs", href: "/blogs" },
  { label: "Help Desk", href: "/help-desk" },
  { label: "Contact Us", href: "/contact" },
];

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="hidden items-center gap-3 rounded-full bg-black/10 px-3 py-3 backdrop-blur-sm xl:flex"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <div key={item.href} className="group relative rounded-full">
            <span
              aria-hidden
              className={cn(
                "absolute inset-0 origin-bottom scale-y-0 rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-focus-within:scale-y-100 group-hover:scale-y-100 motion-reduce:transition-none",
                active && "scale-y-100",
              )}
            />
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="relative z-10 block overflow-hidden text-md rounded-full px-4 py-2 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span
                className={cn(
                  "block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
                  active ? "text-black" : "text-white group-hover:-translate-y-full",
                )}
              >
                {item.label}
              </span>
              {!active && (
                <span
                  aria-hidden
                  className="absolute inset-0 flex translate-y-full items-center justify-center text-black transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-y-0 motion-reduce:transition-none"
                >
                  {item.label}
                </span>
              )}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}