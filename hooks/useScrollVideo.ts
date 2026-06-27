"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseScrollVideoOptions {
  scrollDistance: number;
  duration: number;
  pin?: boolean;
}

export function useScrollVideo({
  scrollDistance,
  duration,
  pin = true,
}: UseScrollVideoOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const setTime = () => {
      if (video.readyState >= 1) video.currentTime = 0;
    };
    setTime();

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: `+=${scrollDistance}`,
      pin,
      scrub: true,
      onUpdate: (self) => {
        setProgress(self.progress);
        if (video.readyState >= 1) {
          video.currentTime = self.progress * duration;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [scrollDistance, duration, pin]);

  return { containerRef, videoRef, progress };
}
