"use client";

import { motion } from "framer-motion";
import { FloatingDaisies } from "@/components/effects/FloatingDaisies";
import { GoldenParticles } from "@/components/effects/GoldenParticles";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at center, #1a0a2e 0%, #0d0118 50%, #000000 100%)",
      }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <FloatingDaisies count={16} />
      <GoldenParticles count={40} />

      {/* Glow orb */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div
          className="h-80 w-80 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,215,0,0.08) 0%, rgba(255,192,203,0.05) 50%, transparent 70%)",
            boxShadow: "0 0 120px rgba(255,215,0,0.12)",
          }}
        />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center">
        {/* Daisy logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <svg width="80" height="80" viewBox="0 0 100 100" aria-label="Margarida">
              {Array.from({ length: 8 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="50"
                  cy="16"
                  rx="9"
                  ry="20"
                  fill="white"
                  fillOpacity="0.9"
                  transform={`rotate(${i * 45} 50 50)`}
                />
              ))}
              <circle cx="50" cy="50" r="16" fill="#ffd700" />
              <circle cx="50" cy="50" r="11" fill="#ffb347" />
              <circle cx="50" cy="50" r="7" fill="#ff9800" fillOpacity="0.7" />
            </svg>
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col gap-3"
        >
          <p className="text-sm font-light uppercase tracking-[0.35em] text-white/40">
            uma surpresa especial
          </p>
          <h1 className="font-serif text-3xl font-light leading-snug text-white sm:text-4xl">
            para{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffd700, #ffb347, #ffc0cb)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Maria Margarida
            </span>{" "}
            ❤️
          </h1>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#ffd700] via-[#ffb347] to-[#ffc0cb]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ delay: 1.6, duration: 2, ease: "easeInOut" }}
            />
          </div>

          {/* Begin button */}
          <motion.button
            onClick={onComplete}
            className="group relative mt-4 overflow-hidden rounded-full border border-white/20 bg-white/8 px-10 py-4 font-serif text-base font-light tracking-widest text-white backdrop-blur-md"
            style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.8, duration: 0.7 }}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.14)" }}
            whileTap={{ scale: 0.96 }}
            aria-label="Começar a experiência"
          >
            <motion.div
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "linear" }}
            />
            <span className="relative z-10">Começar ✨</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
