import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Звичайна картка: суцільна поверхня, тонка рамка, легка реакція на наведення */
export function Card({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-colors duration-300 card hover:border-line-strong",
        className,
      )}
      {...rest}
    />
  );
}
