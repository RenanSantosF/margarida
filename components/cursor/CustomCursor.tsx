"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 300, damping: 28 });
  const y = useSpring(rawY, { stiffness: 300, damping: 28 });

  const trailX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const trailY = useSpring(rawY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    setIsMobile(!hasFinePointer);
    if (!hasFinePointer) return;

    const move = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    document.addEventListener("mousemove", move);
    document.addEventListener("mousedown", down);
    document.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mousedown", down);
      document.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [rawX, rawY]);

  if (isMobile) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* Trail */}
      <motion.div
        className="pointer-events-none fixed z-[9998]"
        style={{ x: trailX, y: trailY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 0.4 : 0, scale: clicking ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <div className="h-8 w-8 rounded-full border border-[#ffd700]/50 bg-[#ffd700]/10" />
      </motion.div>

      {/* Main cursor — daisy */}
      <motion.div
        className="pointer-events-none fixed z-[9999]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0, scale: clicking ? 0.7 : 1 }}
        transition={{ duration: 0.1 }}
      >
        <svg width="20" height="20" viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="20"
              rx="7"
              ry="16"
              fill="white"
              fillOpacity="0.95"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="13" fill="#ffd700" />
        </svg>
      </motion.div>
    </>
  );
}
