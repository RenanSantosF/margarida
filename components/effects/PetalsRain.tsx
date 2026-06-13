"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { randomBetween } from "@/lib/utils";

interface Petal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  xDrift: number;
}

const PETAL_COLORS = ["#ffc0cb", "#ffb6c1", "#ffe4e8", "#fff0f3", "#ffd700", "#fff8e7"];

interface PetalsRainProps {
  count?: number;
  continuous?: boolean;
}

export function PetalsRain({ count = 20, continuous = true }: PetalsRainProps) {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: randomBetween(0, 100),
        delay: continuous ? randomBetween(0, 8) : randomBetween(0, 2),
        duration: randomBetween(6, 12),
        size: randomBetween(10, 22),
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        xDrift: randomBetween(-60, 60),
      })),
    [count, continuous]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{ left: `${petal.x}%`, top: "-30px" }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, petal.xDrift],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: continuous ? Infinity : 0,
            ease: "linear",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.4}
            viewBox="0 0 30 42"
            aria-hidden="true"
          >
            <ellipse cx="15" cy="21" rx="10" ry="18" fill={petal.color} fillOpacity="0.8" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
