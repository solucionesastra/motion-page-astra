"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const springConfig = { damping: 25, stiffness: 200 };

export function CursorEffect({ active }: { active: boolean }) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    if (!active) return;
    if (window.innerWidth < 768) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX - 45);
      y.set(e.clientY - 45);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [active, x, y]);

  if (!active || (typeof window !== "undefined" && window.innerWidth < 768)) {
    return null;
  }

  return (
    <motion.div
      style={{ x: springX, y: springY, mixBlendMode: "difference" }}
      className="pointer-events-none fixed top-0 left-0 z-[9997] h-[90px] w-[90px] rounded-full bg-white"
    />
  );
}
