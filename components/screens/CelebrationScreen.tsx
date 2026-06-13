"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { GoldenParticles } from "@/components/effects/GoldenParticles";
import { HeartParticles } from "@/components/effects/HeartParticles";
import { PetalsRain } from "@/components/effects/PetalsRain";
import { FloatingDaisies } from "@/components/effects/FloatingDaisies";
import { celebrationMessages } from "@/data/story";
import { useVibration } from "@/hooks/useVibration";

function TypewriterMessage({ text, onDone }: { text: string; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
        onDone?.();
      }
    }, 45);
    return () => clearInterval(interval);
  }, [text, onDone]);

  return (
    <span>
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block ml-0.5 h-5 w-0.5 bg-[#ffd700]"
        />
      )}
    </span>
  );
}

export function CelebrationScreen() {
  const [phase, setPhase] = useState<"burst" | "messages" | "glow">("burst");
  const [msgIndex, setMsgIndex] = useState(0);
  const { vibrateCelebration } = useVibration();

  useEffect(() => {
    vibrateCelebration();
    const t = setTimeout(() => setPhase("messages"), 2000);
    return () => clearTimeout(t);
  }, [vibrateCelebration]);

  const handleMsgDone = () => {
    setTimeout(() => {
      if (msgIndex < celebrationMessages.length - 1) {
        setMsgIndex((i) => i + 1);
      } else {
        setPhase("glow");
      }
    }, 1200);
  };

  return (
    <motion.div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, #1a0010 0%, #0d0008 50%, #000 100%)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Continuous effects */}
      <PetalsRain count={25} continuous />
      <HeartParticles count={18} />
      <FloatingDaisies count={12} />

      {/* Burst particles */}
      <AnimatePresence>
        {phase === "burst" && (
          <motion.div
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <GoldenParticles count={60} burst />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <motion.div
          className="h-[600px] w-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,215,0,0.15) 0%, rgba(255,182,193,0.1) 40%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Content */}
      <AnimatePresence>
        {phase !== "burst" && (
          <motion.div
            className="relative z-10 mx-auto max-w-lg text-center"
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Rotating daisy */}
            <motion.div
              className="mb-8 flex justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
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
              </svg>
            </motion.div>

            {/* Glass card */}
            <div
              className="rounded-3xl border border-white/10 p-10 shadow-2xl"
              style={{ backgroundColor: "rgba(255,255,255,0.05)", backdropFilter: "blur(32px)" }}
            >
              <div className="flex flex-col gap-6">
                {celebrationMessages.slice(0, msgIndex + 1).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    {i === msgIndex ? (
                      <p
                        className={`font-serif leading-relaxed ${
                          i === 0
                            ? "text-2xl text-white sm:text-3xl"
                            : i === 1
                            ? "text-lg text-white/70"
                            : "text-2xl text-[#ffd700] sm:text-3xl"
                        }`}
                      >
                        <TypewriterMessage text={msg} onDone={handleMsgDone} />
                      </p>
                    ) : (
                      <p
                        className={`font-serif leading-relaxed ${
                          i === 0
                            ? "text-2xl text-white sm:text-3xl"
                            : i === 1
                            ? "text-lg text-white/70"
                            : "text-2xl text-[#ffd700] sm:text-3xl"
                        }`}
                      >
                        {msg}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Final glow state */}
              {phase === "glow" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="mt-8 flex flex-col items-center gap-4"
                >
                  <div className="h-px w-24 rounded-full bg-gradient-to-r from-transparent via-[#ffd700]/60 to-transparent" />
                  <motion.div
                    className="text-3xl"
                    animate={{ scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🌼❤️🌼
                  </motion.div>
                  <motion.p
                    className="text-xs font-medium uppercase tracking-[0.3em] text-white/30"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    para sempre
                  </motion.p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
