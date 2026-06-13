"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { randomBetween } from "@/lib/utils";

interface Heart {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export function HeartParticles({ count = 15 }: { count?: number }) {
  const hearts = useMemo<Heart[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: randomBetween(5, 95),
        size: randomBetween(14, 36),
        delay: randomBetween(0, 6),
        duration: randomBetween(5, 9),
        opacity: randomBetween(0.4, 0.85),
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute"
          style={{ left: `${h.x}%`, bottom: "-40px", fontSize: h.size }}
          animate={{
            y: [0, -100, -200, -320],
            x: [0, randomBetween(-20, 20), randomBetween(-15, 15), randomBetween(-10, 10)],
            opacity: [0, h.opacity, h.opacity, 0],
            scale: [0.5, 1, 0.9, 0.6],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
