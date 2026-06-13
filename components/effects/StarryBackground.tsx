"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { randomBetween } from "@/lib/utils";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  brightness: number;
}

export function StarryBackground({ count = 80 }: { count?: number }) {
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: randomBetween(0, 100),
        y: randomBetween(0, 100),
        size: randomBetween(1, 3.5),
        delay: randomBetween(0, 4),
        duration: randomBetween(2, 5),
        brightness: randomBetween(0.4, 1),
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,${star.brightness})`,
          }}
          animate={{
            opacity: [star.brightness * 0.3, star.brightness, star.brightness * 0.4, star.brightness],
            scale: [0.8, 1.2, 0.9, 1.1],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
