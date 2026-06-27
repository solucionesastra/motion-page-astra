"use client";

import { motion } from "framer-motion";

const WORDS: { text: string; to: string }[] = [
  { text: "Rápido,", to: "#E0F2FE" },
  { text: "fluido,", to: "#F3E8FF" },
  { text: "moderno", to: "#A78BFA" },
];

export function TextColor({ active }: { active: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-5xl font-semibold md:text-6xl">
      {WORDS.map((word, i) => (
        <motion.span
          key={word.text}
          animate={
            active
              ? { color: ["#FFFFFF", word.to, "#FFFFFF"] }
              : { color: "#FFFFFF" }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: i * 0.3,
          }}
        >
          {word.text}
        </motion.span>
      ))}
    </div>
  );
}
