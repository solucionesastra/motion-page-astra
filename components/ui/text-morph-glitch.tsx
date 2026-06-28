"use client";

import { useEffect, useRef, useState } from "react";

const GLITCH_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&$@*";

export function TextMorphGlitch({
  text,
  progress,
  className,
}: {
  text: string;
  progress: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(text.split("").map(() => " "));
  const rafRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const totalChars = text.length;
    const revealCount = Math.floor(progress * totalChars);

    const tick = () => {
      frameRef.current += 1;
      if (frameRef.current % 3 === 0) {
        setDisplay((prev) =>
          text.split("").map((ch, i) => {
            if (ch === " ") return " ";
            if (i < revealCount) return ch;
            return GLITCH_CHARS[
              Math.floor(Math.random() * GLITCH_CHARS.length)
            ];
          })
        );
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [progress, text]);

  return (
    <p className={`font-mono ${className ?? ""}`}>
      <span aria-hidden="true">
        {display.map((ch, i) => {
          const revealCount = Math.floor(progress * text.length);
          const isRevealed = i < revealCount;
          return (
            <span
              key={i}
              style={{
                color: isRevealed ? "#ffffff" : "#5EEAD4",
                textShadow: isRevealed ? "none" : "0 0 8px rgba(94,234,212,0.8)",
              }}
            >
              {ch}
            </span>
          );
        })}
      </span>
      <span className="sr-only">{text}</span>
    </p>
  );
}
