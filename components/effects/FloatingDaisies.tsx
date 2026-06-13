"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { randomBetween } from "@/lib/utils";

interface Daisy {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

interface FloatingDaisiesProps {
  count?: number;
  className?: string;
}

const DaisySVG = ({ size, opacity }: { size: number; opacity: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    style={{ opacity }}
    aria-hidden="true"
  >
    {/* Petals */}
    {Array.from({ length: 8 }).map((_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy="20"
        rx="8"
        ry="18"
        fill="white"
        fillOpacity="0.9"
        transform={`rotate(${i * 45} 50 50)`}
      />
    ))}
    {/* Center */}
    <circle cx="50" cy="50" r="14" fill="#ffd700" />
    <circle cx="50" cy="50" r="10" fill="#ffb347" />
    <circle cx="50" cy="50" r="6" fill="#ffa500" fillOpacity="0.6" />
  </svg>
);

export function FloatingDaisies({ count = 12, className = "" }: FloatingDaisiesProps) {
  const daisies = useMemo<Daisy[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: randomBetween(2, 95),
        delay: randomBetween(0, 5),
        duration: randomBetween(5, 10),
        size: randomBetween(24, 56),
        opacity: randomBetween(0.3, 0.85),
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {daisies.map((daisy) => (
        <motion.div
          key={daisy.id}
          className="absolute"
          style={{ left: `${daisy.x}%`, bottom: "-60px" }}
          animate={{
            y: [0, -120, -80, -140, -60, -160, -100, -200],
            x: [0, 12, -8, 16, -12, 8, -16, 4],
            rotate: [0, 15, -10, 20, -5, 18, -15, 10],
            opacity: [0, daisy.opacity, daisy.opacity, daisy.opacity * 0.7, 0],
          }}
          transition={{
            duration: daisy.duration,
            delay: daisy.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <DaisySVG size={daisy.size} opacity={1} />
        </motion.div>
      ))}
    </div>
  );
}
