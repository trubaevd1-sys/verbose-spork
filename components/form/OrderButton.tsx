"use client";

import type { ReactNode } from "react";
import type { ServiceId } from "@/content/services";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { useLead } from "./LeadProvider";

type Props = {
  service?: ServiceId;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/** Будь-яка кнопка «Замовити»: відкриває форму заявки з передвибраною послугою */
export function OrderButton({
  service,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
}: Props) {
  const { openLead } = useLead();
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        openLead(service);
      }}
    >
      {children}
    </Button>
  );
}
