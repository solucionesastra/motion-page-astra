"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Loader } from "@/components/sections/Loader";
import { Horse } from "@/components/sections/Horse";
import { Car } from "@/components/sections/Car";

const HandCyber = dynamic(
  () => import("@/components/sections/HandCyber").then((m) => m.HandCyber),
  { ssr: false }
);
const HandAstra = dynamic(
  () => import("@/components/sections/HandAstra").then((m) => m.HandAstra),
  { ssr: false }
);
const CtaFinal = dynamic(
  () => import("@/components/sections/CtaFinal").then((m) => m.CtaFinal),
  { ssr: false }
);

type ActiveSection = "horse" | "car" | "handCyber" | "handAstra" | "cta" | null;

export default function Home() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState<ActiveSection>(null);
  const [glow, setGlow] = useState({ color: "#5EEAD4", intensity: 0 });

  const horseRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const handCyberRef = useRef<HTMLDivElement>(null);
  const handAstraRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loaderDone) return;
    const entries: [ActiveSection, React.RefObject<HTMLDivElement | null>][] = [
      ["horse", horseRef],
      ["car", carRef],
      ["handCyber", handCyberRef],
      ["handAstra", handAstraRef],
      ["cta", ctaRef],
    ];
    const observer = new IntersectionObserver(
      (observed) => {
        observed.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = entries.find(([, ref]) => ref.current === entry.target);
            if (match) setActiveSection(match[0]);
          }
        });
      },
      { threshold: 0.5 }
    );
    entries.forEach(([, ref]) => {
      if (ref.current) observer.observe(ref.current);
    });
    return () => observer.disconnect();
  }, [loaderDone]);

  const handleGlowChange = useCallback((color: string, intensity: number) => {
    setGlow({ color, intensity });
  }, []);

  return (
    <main className="relative w-full">
      {!loaderDone && <Loader onDone={() => setLoaderDone(true)} />}

      <div
        className="transition-opacity duration-[800ms]"
        style={{ opacity: loaderDone ? 1 : 0, transitionTimingFunction: "var(--ease-out)" }}
      >
        <div ref={horseRef}>
          <Horse cursorActive={activeSection === "horse"} />
        </div>
        <div ref={carRef}>
          <Car cursorActive={activeSection === "car"} />
        </div>
        <div ref={handCyberRef}>
          <HandCyber
            cursorActive={activeSection === "handCyber"}
            onGlowChange={handleGlowChange}
          />
        </div>
        <div ref={handAstraRef}>
          <HandAstra
            cursorActive={activeSection === "handAstra"}
            inheritedGlow={glow}
          />
        </div>
        <div ref={ctaRef}>
          <CtaFinal />
        </div>
      </div>
    </main>
  );
}
