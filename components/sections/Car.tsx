"use client";

import { useRef } from "react";
import { useScrollVideo } from "@/hooks/useScrollVideo";
import { useCursorDesaturate } from "@/hooks/useCursorDesaturate";
import { MinimalistTextEffect } from "@/components/ui/minimalist-text-effect";
import { TextColor } from "@/components/ui/text-color";
import { ASSETS } from "@/lib/assets";

export function Car({ cursorActive }: { cursorActive: boolean }) {
  const { containerRef, videoRef, progress } = useScrollVideo({
    scrollDistance: 1800,
    duration: 8,
  });
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  useCursorDesaturate(wrapperRef, cursorActive);

  const glowIntensity = Math.min(progress * 0.3, 0.3);
  const shadowBlur = 15 + Math.min(progress, 1) * 10;
  const visible = progress < 0.85;

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <div ref={wrapperRef} className="absolute inset-0">
        <video
          ref={videoRef}
          src={ASSETS.car.video}
          poster={ASSETS.car.poster}
          muted
          playsInline
          preload="metadata"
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

      <div className="absolute top-[20%] left-1/2 z-10 w-full -translate-x-1/2 px-6 text-center">
        <MinimalistTextEffect
          text="Hoy, andamos distinto"
          visible={visible}
          className="text-lg font-medium md:text-2xl"
        />
      </div>

      <div className="absolute bottom-[12%] left-1/2 z-10 w-full -translate-x-1/2 px-6 text-center">
        <TextColor active={visible} />
      </div>
    </section>
  );
}
