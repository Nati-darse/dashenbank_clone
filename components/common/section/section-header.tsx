import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  href: string;
  linkLabel: string;
  className?: string;
  titleClassName?: string;
}

export default function SectionHeader({
  title,
  description,
  href,
  linkLabel,
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <section className={cn("w-full max-w-6xl", className)}>
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex flex-col gap-3">
          <h2 className={cn("text-2xl font-bold text-foreground md:text-3xl", titleClassName)}>{title}</h2>
          {description && <p className="hidden text-sm text-muted-foreground md:block">{description}</p>}
        </div>
        <Link
          href={href}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-3xl bg-white px-6 text-sm font-medium text-black shadow outline-none focus-visible:ring-2 focus-visible:ring-ring hover:scale-x-110 "
        >
          {linkLabel}
          <ArrowRight className="size-5  " strokeWidth={3} aria-hidden />
        </Link>
      </div>
    </section>
  );
}

