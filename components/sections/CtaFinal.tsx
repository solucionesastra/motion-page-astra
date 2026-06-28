"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FallingPattern } from "@/components/ui/falling-pattern";
import { CtaCard } from "@/components/ui/cta-card";
import { ASSETS } from "@/lib/assets";

export function CtaFinal() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reduced]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-24"
    >
      <video
        ref={videoRef}
        src={ASSETS.ctaFinal.video}
        muted
        playsInline
        loop
        autoPlay
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <FallingPattern />

      <div className="relative z-10 mb-10 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-3xl font-medium text-white/70 md:text-5xl"
        >
          El resto sigue quieto.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mt-2 text-3xl font-semibold text-white md:text-5xl"
          style={{
            textShadow: "0 0 40px rgba(167,139,250,0.6)",
          }}
        >
          <motion.span
            animate={
              reduced
                ? undefined
                : { scale: [1, 1.05, 1] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }
            className="inline-block"
          >
            Vos no.
          </motion.span>
        </motion.p>
      </div>

      <div className="relative z-10">
        <CtaCard />
      </div>
    </section>
  );
}
