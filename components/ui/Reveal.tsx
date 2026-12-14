"use client";

import { m, type HTMLMotionProps } from "framer-motion";

type Common = { delay?: number; y?: number };
type Props =
  | (HTMLMotionProps<"div"> & Common & { as?: "div" })
  | (HTMLMotionProps<"li"> & Common & { as: "li" });

const transition = (delay: number) => ({ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const });

/** Плавна поява при скролі. При prefers-reduced-motion рух вимикається (MotionConfig). */
export function Reveal(props: Props) {
  const anim = (delay = 0, y = 24) => ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: transition(delay),
  });

  if (props.as === "li") {
    const { as: _as, delay, y, ...rest } = props;
    void _as;
    return <m.li {...anim(delay, y)} {...rest} />;
  }
  const { as: _as, delay, y, ...rest } = props;
  void _as;
  return <m.div {...anim(delay, y)} {...rest} />;
}
