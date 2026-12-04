import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends ComponentProps<"div"> {
  fluid?: boolean;
}

export default function Container({ fluid = false, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        fluid ? "max-w-none px-4 sm:px-6 lg:px-10" : "max-w-7xl px-4 sm:px-6 lg:px-8",
        className,
      )}
      {...props}
    />
  );
}