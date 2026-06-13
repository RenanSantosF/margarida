"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = (current / total) * 100;

  return (
    <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2" role="progressbar" aria-valuenow={current} aria-valuemax={total} aria-label="Progresso da história">
      <div className="flex flex-col items-center gap-2">
        {/* Dots */}
        <div className="flex gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              className="rounded-full"
              animate={{
                width: i === current - 1 ? 20 : 6,
                height: 6,
                backgroundColor:
                  i < current
                    ? "#ffd700"
                    : "rgba(255,255,255,0.25)",
                boxShadow:
                  i === current - 1
                    ? "0 0 8px rgba(255,215,0,0.7)"
                    : "none",
              }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          ))}
        </div>

        {/* Bar */}
        <div className="h-0.5 w-32 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#ffd700] to-[#ffb347]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}
