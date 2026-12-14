"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";
import { LeadProvider } from "@/components/form/LeadProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {/* reducedMotion="user": при prefers-reduced-motion анімації трансформацій вимикаються */}
      <MotionConfig reducedMotion="user">
        <LeadProvider>{children}</LeadProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
