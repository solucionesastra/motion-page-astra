"use client";

import { motion, useReducedMotion } from "framer-motion";

const PHRASES = [
  "Más tiempo en tu web",
  "Tu web trabaja mientras dormís",
  "Una primera impresión que pega",
  "Tu marca, en movimiento",
  "Se ve y se siente distinto",
  "Nada de plantilla genérica",
  "Una web que no se olvida",
  "Movimiento que vende",
];

export function Marquee() {
  const reduced = useReducedMotion();
  const content = PHRASES.join(" • ") + " • ";

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[42%] z-0 -translate-y-1/2 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)",
      }}
    >
      <motion.div
        className="flex whitespace-nowrap text-base font-semibold md:text-xl"
        style={{
          color: "transparent",
          WebkitTextStroke: "1px rgba(255,255,255,0.12)",
        }}
        animate={reduced ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduced ? undefined : { duration: 26, repeat: Infinity, ease: "linear" }
        }
      >
        <span className="px-4">{content}</span>
        <span className="px-4">{content}</span>
      </motion.div>
    </div>
  );
}
