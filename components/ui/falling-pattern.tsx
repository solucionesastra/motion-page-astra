"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FallingPattern() {
  const reduced = useReducedMotion();

  return (
    <div
      className="absolute inset-0 h-full w-full overflow-hidden [mask-image:radial-gradient(ellipse_at_center,transparent,var(--background))]"
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-[-50%] h-[200%] w-[200%]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent 0px, transparent 38px, var(--color-purple) 39px, transparent 40px)",
          backgroundColor: "var(--background)",
          opacity: 0.18,
        }}
        animate={
          reduced
            ? undefined
            : { backgroundPosition: ["0% 0%", "0% 100%"] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 150, repeat: Infinity, ease: "linear" }
        }
      />
      <div className="absolute inset-0 backdrop-blur-[1em]" />
    </div>
  );
}
