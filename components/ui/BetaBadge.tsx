import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

export function BetaBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line-strong px-2 py-0.5 font-mono text-[0.65rem] font-medium tracking-wider whitespace-nowrap text-muted uppercase",
        className,
      )}
      title="Сайт працює в бета-версії"
    >
      <span className="size-1.5 rounded-full bg-cyan-soft" aria-hidden="true" />
      {siteConfig.version}
    </span>
  );
}
