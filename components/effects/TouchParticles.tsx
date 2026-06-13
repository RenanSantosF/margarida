"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";

interface TouchParticle {
  id: number;
  x: number;
  y: number;
}

export function TouchParticles() {
  const [particles, setParticles] = useState<TouchParticle[]>([]);
  const counterRef = { current: 0 };

  const addParticle = useCallback((x: number, y: number) => {
    const id = ++counterRef.current;
    setParticles((prev) => [...prev.slice(-20), { id, x, y }]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 1000);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handleTouch = (e: TouchEvent) => {
      Array.from(e.changedTouches).forEach((touch) => {
        addParticle(touch.clientX, touch.clientY);
      });
    };
    const handleClick = (e: MouseEvent) => {
      addParticle(e.clientX, e.clientY);
    };

    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("click", handleClick);
    };
  }, [addParticle]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{ left: p.x - 20, top: p.y - 20 }}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.circle
                  key={i}
                  cx={20 + Math.cos((i * Math.PI * 2) / 6) * 14}
                  cy={20 + Math.sin((i * Math.PI * 2) / 6) * 14}
                  r="3"
                  fill={i % 2 === 0 ? "#ffd700" : "#ffc0cb"}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                />
              ))}
              <motion.circle cx="20" cy="20" r="5" fill="rgba(255,215,0,0.4)" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
