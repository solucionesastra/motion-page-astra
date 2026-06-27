"use client";

import { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";

const VIDEO_COUNT = 6;
const MIN_DURATION = 2000;

export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startTimeRef = useRef<number>(0);
  const loadedRef = useRef(0);

  useEffect(() => {
    startTimeRef.current = Date.now();
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;
    lenis?.stop();
    document.body.classList.add("locked");

    const urls = Object.values(ASSETS).map((a) => a.video);
    let cancelled = false;

    urls.forEach((url) => {
      const probe = document.createElement("video");
      probe.preload = "auto";
      probe.muted = true;
      probe.src = url;
      const markLoaded = () => {
        if (cancelled) return;
        loadedRef.current += 1;
        setProgress((loadedRef.current / VIDEO_COUNT) * 100);
      };
      probe.addEventListener("loadeddata", markLoaded, { once: true });
      probe.addEventListener("error", markLoaded, { once: true });
    });

    const fallback = window.setInterval(() => {
      setProgress((p) => (p < 95 ? Math.min(95, p + (p < 20 ? 4 : 1)) : p));
    }, 120);

    return () => {
      cancelled = true;
      window.clearInterval(fallback);
    };
  }, []);

  useEffect(() => {
    const elapsed = Date.now() - startTimeRef.current;
    const done = progress >= 100 || elapsed > 5000;
    if (done && elapsed >= MIN_DURATION && !exiting) {
      setExiting(true);
      const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
        .__lenis;
      window.setTimeout(() => {
        setMounted(false);
        document.body.classList.remove("locked");
        lenis?.start();
        onDone();
      }, 800);
    }
  }, [progress, exiting, onDone]);

  useEffect(() => {
    if (window.innerWidth < 768 || exiting) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let x = -9999;
    let y = -9999;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 80);
      const alpha = 0.6 * (progress / 100);
      gradient.addColorStop(0, `rgba(167,139,250,${alpha})`);
      gradient.addColorStop(1, "rgba(167,139,250,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [progress, exiting]);

  if (!mounted) return null;

  const clamped = Math.round(Math.min(100, progress));

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-[800ms]"
      style={{
        opacity: exiting ? 0 : 1,
        transitionTimingFunction: "var(--ease-out)",
      }}
    >
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        src={ASSETS.loader.video}
        poster={ASSETS.loader.poster}
        muted
        playsInline
        autoPlay
        loop
        preload="auto"
      />
      <div className="absolute inset-0 bg-black/50" />

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 hidden md:block"
        style={{ opacity: exiting ? 0 : 1, transition: "opacity 800ms var(--ease-out)" }}
      />

      <div className="relative z-20 flex w-full max-w-[400px] flex-col items-center gap-4 px-6">
        <div
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-live="polite"
          className="h-2 w-3/5 max-w-[400px] overflow-hidden rounded-none bg-white/10"
          style={{ imageRendering: "pixelated" }}
        >
          <div
            className="h-full bg-white transition-[width] duration-300 ease-out"
            style={{ width: `${clamped}%` }}
          />
        </div>
        {clamped >= 95 && (
          <div className="h-px w-3/5 animate-[fadein_0.3s_ease-out] bg-white/40" />
        )}
        <p className="font-mono text-xs tracking-[0.15em] text-white/80">
          Cargando algo increíble
        </p>
      </div>
    </div>
  );
}
