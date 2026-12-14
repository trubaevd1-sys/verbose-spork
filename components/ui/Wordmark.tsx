import Link from "next/link";
import { siteConfig } from "@/content/site";
import { LogoMark } from "./LogoMark";
import { cn } from "@/lib/cn";

export function Wordmark({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex min-h-11 items-center gap-2.5", className)}
      aria-label={`${siteConfig.name} — на головну`}
    >
      <LogoMark className="h-7 w-auto transition-transform duration-500 group-hover:-rotate-6" />
      <span className="font-display text-[1.05rem] font-semibold tracking-tight">
        Logo<span className="text-gradient">.Craft</span>
      </span>
    </Link>
  );
}
