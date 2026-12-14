import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "telegram" | "instagram";
export type ButtonSize = "md" | "lg";

const base =
  "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  // Темний текст на градієнті — контраст AA
  // Світла кнопка з темним текстом — максимальний контраст, без градієнтів
  primary: "bg-fg text-bg hover:bg-violet-soft",
  secondary: "border border-line-strong text-fg hover:border-fg/60 hover:bg-white/5",
  ghost: "text-fg hover:bg-white/5",
  telegram: "bg-telegram text-bg hover:brightness-110",
  instagram:
    "border border-transparent text-fg [background:linear-gradient(var(--color-bg),var(--color-bg))_padding-box,var(--grad-instagram)_border-box]",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(base, variants[variant], sizes[size]);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  return <button type={type} className={cn(buttonClasses(variant, size), className)} {...rest} />;
}

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize };

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: LinkButtonProps) {
  return <Link className={cn(buttonClasses(variant, size), className)} {...rest} />;
}

type ExternalProps = ComponentProps<"a"> & { variant?: ButtonVariant; size?: ButtonSize };

export function ExternalButton({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: ExternalProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonClasses(variant, size), className)}
      {...rest}
    />
  );
}
