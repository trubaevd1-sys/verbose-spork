"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/cn";

// three.js вантажиться окремим чанком лише на клієнті й не блокує першу відрисовку
const LogoScene = dynamic(() => import("./LogoScene"), { ssr: false, loading: () => null });

type Mode = "fallback" | "3d";

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function isWeakDevice(): boolean {
  const nav = navigator as NavigatorWithHints;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  return cores <= 2 || memory <= 2 || nav.connection?.saveData === true;
}

/**
 * 3D-логотип у hero з fallback на SVG.
 * SVG показується одразу (SSR) і лишається, якщо:
 *  — увімкнено prefers-reduced-motion,
 *  — WebGL недоступний,
 *  — пристрій слабкий / режим економії трафіку.
 */
export function HeroLogo({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("fallback");
  const [ready, setReady] = useState(false);
  const [lite, setLite] = useState(true);
  const [visible, setVisible] = useState(true);
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !hasWebGL() || isWeakDevice()) return;

    const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      setLite(small);
      setMode("3d");
    };
    // Чекаємо, поки сторінка стане інтерактивною, і тільки тоді вантажимо 3D
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function")
        window.requestIdleCallback(cb, { timeout: 2500 });
      else setTimeout(cb, 1200);
    };
    const run = () => idle(start);
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", run);
    };
  }, []);

  // Курсор → нахил логотипа (по всьому вікну, не лише над canvas)
  useEffect(() => {
    if (mode !== "3d") return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mode]);

  // Поза екраном — рендер на паузі
  useEffect(() => {
    if (mode !== "3d" || !wrapper.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(wrapper.current);
    return () => io.disconnect();
  }, [mode]);

  return (
    <div ref={wrapper} className={cn("relative", className)}>
      {/* Світіння під знаком */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.35),rgb(6_182_212/0.15)_45%,transparent_70%)] blur-2xl"
      />
      <div
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity duration-700",
          ready ? "opacity-0" : "opacity-100",
        )}
      >
        <LogoMark
          animated
          className="animate-float-soft w-[78%] max-w-[30rem]"
          title="Знак Logo.Craft"
        />
      </div>
      {mode === "3d" && (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <LogoScene
            lite={lite}
            pointer={pointer}
            active={visible}
            onReady={() => setReady(true)}
          />
        </div>
      )}
    </div>
  );
}
