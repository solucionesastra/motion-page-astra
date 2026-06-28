"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useScrollVideo } from "@/hooks/useScrollVideo";
import { useCursorDesaturate } from "@/hooks/useCursorDesaturate";
import { Marquee } from "@/components/ui/marquee";
import { lerpColor } from "@/lib/color";
import { ASSETS } from "@/lib/assets";

export function HandAstra({
  cursorActive,
  inheritedGlow,
}: {
  cursorActive: boolean;
  inheritedGlow: { color: string; intensity: number };
}) {
  const { containerRef, videoRef, progress } = useScrollVideo({
    scrollDistance: 1900,
    duration: 8,
  });
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  useCursorDesaturate(wrapperRef, cursorActive);

  const glowColor =
    progress < 0.8
      ? inheritedGlow.color
      : lerpColor("#5EEAD4", "#FFF8E7", (progress - 0.8) / 0.2);
  const shadowBlur = 30 + Math.min(progress, 1) * 15;

  const logoVisible = progress > 0.8;

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <div ref={wrapperRef} className="absolute inset-0">
        <video
          ref={videoRef}
          src={ASSETS.handAstra.video}
          poster={ASSETS.handAstra.poster}
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          boxShadow: `inset 0 0 ${shadowBlur}px ${glowColor
            .replace("rgb", "rgba")
            .replace(")", ",0.9)")}`,
        }}
      />
      <Marquee />

      <div className="absolute inset-x-0 top-[15%] z-10 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={
            progress > 0.05 && progress < 0.3
              ? { opacity: 1, filter: "blur(0px)" }
              : { opacity: progress >= 0.3 ? 1 : 0 }
          }
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-xl text-xl font-medium text-white md:text-3xl"
        >
          Hay webs que se ven. Y webs que se sienten.
        </motion.p>
      </div>

      <div className="absolute inset-x-0 bottom-[12%] z-10 flex flex-col items-center gap-4 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={logoVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="font-mono text-2xl font-bold tracking-[0.1em] text-white"
        >
          ASTRA
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={logoVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="text-2xl font-medium text-white md:text-4xl"
        >
          Le damos vida a tu web.
        </motion.p>
      </div>
    </section>
  );
}
