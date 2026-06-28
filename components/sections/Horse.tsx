"use client";

import { useRef } from "react";
import { useScrollVideo } from "@/hooks/useScrollVideo";
import { useCursorDesaturate } from "@/hooks/useCursorDesaturate";
import { BlurTextAnimation } from "@/components/ui/blur-text-animation";
import { ASSETS } from "@/lib/assets";

export function Horse({ cursorActive }: { cursorActive: boolean }) {
  const { containerRef, videoRef, progress } = useScrollVideo({
    scrollDistance: 1000,
    duration: 4,
  });
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  useCursorDesaturate(wrapperRef, cursorActive);

  const glowIntensity = Math.min(progress * 0.8, 0.8);
  const shadowBlur = 20 + progress * 40;

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <div ref={wrapperRef} className="absolute inset-0">
        <video
          ref={videoRef}
          src={ASSETS.horse.video}
          poster={ASSETS.horse.poster}
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          boxShadow: `inset 0 0 ${shadowBlur}px rgba(255,255,255,${glowIntensity})`,
        }}
      />

      <div className="absolute bottom-[10%] left-[5%] right-[5%] z-10 md:left-auto md:right-[10%] md:max-w-md">
        <BlurTextAnimation
          text="Hace un tiempo, andábamos a caballo"
          visible={progress > 0 && progress < 0.8}
          className="text-xl font-medium text-white md:text-2xl"
        />
      </div>
    </section>
  );
}
