"use client";

import { useEffect } from "react";
import { useScrollVideo } from "@/hooks/useScrollVideo";
import { CursorEffect } from "@/components/ui/cursor-effect";
import { TextMorphGlitch } from "@/components/ui/text-morph-glitch";
import { lerpColor } from "@/lib/color";
import { ASSETS } from "@/lib/assets";

export function HandCyber({
  cursorActive,
  onGlowChange,
}: {
  cursorActive: boolean;
  onGlowChange: (color: string, intensity: number) => void;
}) {
  const { containerRef, videoRef, progress } = useScrollVideo({
    scrollDistance: 1900,
    duration: 6,
  });

  const glowIntensity = progress;
  const shadowBlur = 15 + progress * 35;
  const color = lerpColor("#FFF8E7", "#5EEAD4", progress);

  useEffect(() => {
    onGlowChange(color, glowIntensity);
  }, [color, glowIntensity, onGlowChange]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        src={ASSETS.handCyber.video}
        poster={ASSETS.handCyber.poster}
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          boxShadow: `inset 0 0 ${shadowBlur}px ${color
            .replace("rgb", "rgba")
            .replace(")", `,${glowIntensity})`)}`,
        }}
      />

      <CursorEffect active={cursorActive} />

      <div className="absolute inset-x-0 top-[55%] z-10 px-6 text-center">
        <TextMorphGlitch
          text="Lo que parecía imposible, hoy lo tenés al alcance de la mano."
          progress={progress}
          className="mx-auto max-w-2xl text-2xl md:text-4xl"
        />
      </div>
    </section>
  );
}
