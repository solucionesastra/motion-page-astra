"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function BlurTextAnimation({
  text,
  visible,
  className,
}: {
  text: string;
  visible: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(visible);

  useEffect(() => {
    if (!visible) {
      setShow(false);
      return;
    }
    setShow(true);
    if (reduced) return;
    const interval = window.setInterval(() => {
      setShow(false);
      window.setTimeout(() => setShow(true), 50);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [visible, reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.p
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className={className}
        >
          {text}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
