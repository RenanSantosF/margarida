"use client";

import { motion } from "framer-motion";

interface ScreenCounterProps {
  current: number;
  total: number;
}

export function ScreenCounter({ current, total }: ScreenCounterProps) {
  const remaining = total - current;

  return (
    <motion.div
      className="fixed right-4 top-6 z-40"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
        <p className="text-xs font-medium text-white/60">
          {remaining > 0 ? (
            <>
              <span className="text-[#ffd700]">{remaining}</span> tela{remaining !== 1 ? "s" : ""} restante{remaining !== 1 ? "s" : ""}
            </>
          ) : (
            <span className="text-[#ffc0cb]">Momento especial ❤️</span>
          )}
        </p>
      </div>
    </motion.div>
  );
}
