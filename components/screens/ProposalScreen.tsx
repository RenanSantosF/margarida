"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { FloatingDaisies } from "@/components/effects/FloatingDaisies";
import { GoldenParticles } from "@/components/effects/GoldenParticles";
import { HeartParticles } from "@/components/effects/HeartParticles";
import { NoButton } from "@/components/ui/NoButton";
import { useVibration } from "@/hooks/useVibration";

interface ProposalScreenProps {
  onYes: () => void;
}

export function ProposalScreen({ onYes }: ProposalScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { vibrateMedium, vibrateNoButton } = useVibration();
  const [noClicked, setNoClicked] = useState(false);

  const handleYes = () => {
    vibrateMedium();
    onYes();
  };

  const handleFirstNo = () => {
    vibrateNoButton();
    setNoClicked(true);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
      style={{
        background: "radial-gradient(ellipse at 40% 50%, #2e0a1a 0%, #180010 50%, #000 100%)",
      }}
    >
      {/* NoButton only mounts after the first click on Não */}
      {noClicked && <NoButton containerRef={containerRef} />}

      <FloatingDaisies count={14} />
      <GoldenParticles count={25} />
      <HeartParticles count={10} />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.div
          className="h-[500px] w-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,182,193,0.12) 0%, rgba(255,215,0,0.06) 50%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-md text-center"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Daisy */}
        <motion.div
          className="mb-8 flex justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <svg width="72" height="72" viewBox="0 0 100 100" aria-label="Margarida">
            {Array.from({ length: 8 }).map((_, i) => (
              <ellipse
                key={i}
                cx="50"
                cy="16"
                rx="9"
                ry="20"
                fill="white"
                fillOpacity="0.85"
                transform={`rotate(${i * 45} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="16" fill="#ffd700" />
            <circle cx="50" cy="50" r="11" fill="#ffb347" />
          </svg>
        </motion.div>

        {/* Glass card */}
        <div
          className="rounded-3xl border border-white/10 p-8 shadow-2xl sm:p-12"
          style={{ backgroundColor: "rgba(255,255,255,0.04)", backdropFilter: "blur(28px)" }}
        >
          <motion.p
            className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-white/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            a pergunta mais importante
          </motion.p>

          <motion.h2
            className="mb-2 font-serif text-3xl font-light leading-tight text-white sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Maria Margarida...
          </motion.h2>

          <motion.p
            className="font-serif text-2xl font-light leading-snug text-white/90 sm:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Quer namorar comigo?{" "}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-block"
            >
              ❤️
            </motion.span>
          </motion.p>

          <motion.div
            className="mx-auto my-8 h-px w-16 rounded-full bg-[#ffd700]/40"
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          />

          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.7 }}
          >
            <motion.button
              onClick={handleYes}
              className="relative overflow-hidden rounded-full px-10 py-4 text-base font-semibold text-black shadow-lg"
              style={{
                background: "linear-gradient(135deg, #ffd700, #ffb347)",
                boxShadow: "0 0 30px rgba(255,215,0,0.4)",
              }}
              whileHover={{ scale: 1.08, boxShadow: "0 0 50px rgba(255,215,0,0.6)" }}
              whileTap={{ scale: 0.95 }}
              aria-label="Sim, quero namorar"
            >
              <motion.div
                className="pointer-events-none absolute inset-0 bg-white/20"
                style={{ translateX: "-100%" }}
                animate={{ translateX: "200%" }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <span className="relative z-10">Sim 💛</span>
            </motion.button>

            {!noClicked && (
              <motion.button
                onClick={handleFirstNo}
                className="rounded-full border border-white/20 px-8 py-4 text-base font-medium text-white/60 backdrop-blur-sm"
                style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.10)" }}
                whileTap={{ scale: 0.95 }}
                aria-label="Não"
              >
                Não 🙈
              </motion.button>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
