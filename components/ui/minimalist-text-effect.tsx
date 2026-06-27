"use client";

import { useRef, useState } from "react";

export function MinimalistTextEffect({
  text,
  visible,
  className,
}: {
  text: string;
  visible: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const onMove = (e: React.MouseEvent<HTMLParagraphElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <p
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos(null)}
      className={`relative transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      } ${className ?? ""}`}
      style={{
        backgroundImage: pos
          ? `radial-gradient(circle 120px at ${pos.x}px ${pos.y}px, #ffffff 100%, rgba(255,255,255,0.45) 100%)`
          : undefined,
        backgroundClip: pos ? "text" : undefined,
        WebkitBackgroundClip: pos ? "text" : undefined,
        color: pos ? "transparent" : "#ffffff",
      }}
    >
      {text}
    </p>
  );
}
