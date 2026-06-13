"use client";

import { motion } from "framer-motion";

interface NextButtonProps {
  onClick: () => void;
  label?: string;
}

export function NextButton({ onClick, label = "Próximo ➜" }: NextButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="group relative overflow-hidden rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all"
      whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.18)" }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      aria-label={label}
    >
      {/* Shimmer */}
      <motion.div
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
      />
      <span className="relative z-10 tracking-wide">{label}</span>
    </motion.button>
  );
}
