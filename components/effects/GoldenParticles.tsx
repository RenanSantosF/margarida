"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { randomBetween } from "@/lib/utils";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

interface GoldenParticlesProps {
  count?: number;
  burst?: boolean;
}

const COLORS = [
  "#ffd700",
  "#ffb347",
  "#ffe082",
  "#fff8e7",
  "#ffc0cb",
  "#ffffff",
  "#f4c430",
];

export function GoldenParticles({ count = 30, burst = false }: GoldenParticlesProps) {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: randomBetween(0, 100),
        y: randomBetween(0, 100),
        size: randomBetween(3, 10),
        delay: randomBetween(0, burst ? 0.5 : 4),
        duration: randomBetween(2, burst ? 3 : 6),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      })),
    [count, burst]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          animate={
            burst
              ? {
                  y: [0, randomBetween(-200, -400)],
                  x: [0, randomBetween(-150, 150)],
                  opacity: [1, 0],
                  scale: [1, 0.2],
                }
              : {
                  y: [0, randomBetween(-30, 30)],
                  opacity: [0, 0.8, 0.8, 0],
                  scale: [0.5, 1, 0.8, 0.2],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: burst ? 0 : Infinity,
            ease: burst ? "easeOut" : "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
