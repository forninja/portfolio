"use client";

import { motion, useReducedMotion } from "motion/react";

/** A slow azure "playhead" that sweeps across the beat grid, like a metronome arm. */
export function Playhead() {
  const reduce = useReducedMotion();

  if (reduce) {
    return <span className="pointer-events-none absolute inset-y-0 left-[33%] w-px bg-azure/40" aria-hidden />;
  }

  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 w-px bg-azure/50"
      style={{ boxShadow: "0 0 14px var(--color-azure)" }}
      initial={{ left: "4%" }}
      animate={{ left: ["4%", "96%", "4%"] }}
      transition={{ duration: 9, ease: [0.37, 0, 0.63, 1], repeat: Infinity }}
    />
  );
}
