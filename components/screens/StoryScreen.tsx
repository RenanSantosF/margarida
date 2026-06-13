"use client";

import { motion, AnimatePresence, type Transition, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import type { StoryScreen as StoryScreenType } from "@/data/story";
import { FloatingDaisies } from "@/components/effects/FloatingDaisies";
import { GoldenParticles } from "@/components/effects/GoldenParticles";
import { HeartParticles } from "@/components/effects/HeartParticles";
import { PetalsRain } from "@/components/effects/PetalsRain";
import { StarryBackground } from "@/components/effects/StarryBackground";
import { NextButton } from "@/components/ui/NextButton";
import { useIdleAnimation } from "@/hooks/useIdleAnimation";

const THEME_CONFIGS = {
  daisies: {
    bg: "radial-gradient(ellipse at 30% 70%, #1a0a2e 0%, #0d0118 60%, #000 100%)",
    accent: "#ffd700",
    effect: "daisies",
  },
  stars: {
    bg: "radial-gradient(ellipse at 50% 20%, #0a0a2e 0%, #060618 60%, #000 100%)",
    accent: "#c8b4ff",
    effect: "stars",
  },
  hearts: {
    bg: "radial-gradient(ellipse at 70% 30%, #2e0a1a 0%, #180010 60%, #000 100%)",
    accent: "#ff6b8a",
    effect: "hearts",
  },
  petals: {
    bg: "radial-gradient(ellipse at 20% 80%, #2e1a0a 0%, #180c00 60%, #000 100%)",
    accent: "#ffb6c1",
    effect: "petals",
  },
  lights: {
    bg: "radial-gradient(ellipse at 80% 50%, #0a2e1a 0%, #001810 60%, #000 100%)",
    accent: "#7fffd4",
    effect: "particles",
  },
  particles: {
    bg: "radial-gradient(ellipse at 50% 50%, #1a1a0a 0%, #100e00 60%, #000 100%)",
    accent: "#ffd700",
    effect: "particles",
  },
  warm: {
    bg: "radial-gradient(ellipse at 40% 60%, #2e1a08 0%, #180b00 60%, #000 100%)",
    accent: "#ffb347",
    effect: "daisies",
  },
  cosmic: {
    bg: "radial-gradient(ellipse at 60% 40%, #0a0a3e 0%, #04041e 60%, #000 100%)",
    accent: "#a78bfa",
    effect: "stars",
  },
  garden: {
    bg: "radial-gradient(ellipse at 50% 80%, #0a2e10 0%, #001808 60%, #000 100%)",
    accent: "#86efac",
    effect: "petals",
  },
} as const;

const typewriterVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
};

const charVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

type AnimStyle = "typewriter" | "slide-up" | "fade" | "zoom" | "stagger" | "reveal";

interface AnimConfig {
  initial: Record<string, unknown>;
  animate: Record<string, unknown>;
  transition: Transition;
}

const ANIM_CONFIGS: Record<Exclude<AnimStyle, "typewriter">, AnimConfig> = {
  "slide-up": {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1.2, delay: 0.3 },
  },
  zoom: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.9, ease: [0.34, 1.56, 0.64, 1] as number[], delay: 0.3 },
  },
  stagger: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay: 0.3 },
  },
  reveal: {
    initial: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
    animate: { opacity: 1, clipPath: "inset(0 0% 0 0)" },
    transition: { duration: 1, ease: "easeInOut", delay: 0.3 },
  },
};

function TypewriterText({ text }: { text: string }) {
  return (
    <motion.p
      className="font-serif text-xl leading-relaxed text-white/90 sm:text-2xl"
      variants={typewriterVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split("").map((char, i) => (
        <motion.span key={i} variants={charVariants}>
          {char}
        </motion.span>
      ))}
    </motion.p>
  );
}

function AnimatedText({ text, animStyle }: { text: string; animStyle: Exclude<AnimStyle, "typewriter"> }) {
  const cfg = ANIM_CONFIGS[animStyle];
  return (
    <motion.p
      className="font-serif text-xl leading-relaxed text-white/90 sm:text-2xl"
      initial={cfg.initial as Parameters<typeof motion.p>[0]["initial"]}
      animate={cfg.animate as Parameters<typeof motion.p>[0]["animate"]}
      transition={cfg.transition}
    >
      {text}
    </motion.p>
  );
}

function BackgroundEffect({ type }: { type: string }) {
  switch (type) {
    case "daisies":
      return <FloatingDaisies count={10} />;
    case "stars":
      return <StarryBackground count={70} />;
    case "hearts":
      return <HeartParticles count={12} />;
    case "petals":
      return <PetalsRain count={18} />;
    case "particles":
      return <GoldenParticles count={35} />;
    default:
      return <GoldenParticles count={20} />;
  }
}

interface StoryScreenProps {
  screen: StoryScreenType;
  onNext: () => void;
  direction: number;
}

export function StoryScreen({ screen, onNext, direction }: StoryScreenProps) {
  const config = THEME_CONFIGS[screen.theme];
  const isIdle = useIdleAnimation(5000);
  const [key, setKey] = useState(screen.id);

  useEffect(() => {
    setKey(screen.id);
  }, [screen.id]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={key}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20"
        style={{ background: config.bg }}
        initial={{ opacity: 0, x: direction * 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction * -80 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as number[] }}
      >
        <BackgroundEffect type={config.effect} />

        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <motion.div
            className="h-96 w-96 rounded-full"
            style={{
              background: `radial-gradient(circle, ${config.accent}30 0%, transparent 70%)`,
            }}
            animate={
              isIdle
                ? { scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }
                : { scale: 1, opacity: 0.3 }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Glass card */}
        <motion.div
          className="relative z-10 mx-auto max-w-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div
            className="rounded-3xl border border-white/10 p-8 text-center shadow-2xl sm:p-12"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}
          >
            {/* Emoji */}
            {screen.emoji && (
              <motion.div
                className="mb-6 text-4xl"
                animate={
                  isIdle
                    ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 2, repeat: Infinity }}
              >
                {screen.emoji}
              </motion.div>
            )}

            {/* Title */}
            {screen.title && (
              <motion.p
                className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-white/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {screen.title}
              </motion.p>
            )}

            {/* Main text */}
            <div className="mb-4">
              {screen.textAnimation === "typewriter" ? (
                <TypewriterText text={screen.text} />
              ) : (
                <AnimatedText
                  text={screen.text}
                  animStyle={screen.textAnimation}
                />
              )}
            </div>

            {/* Subtext */}
            {screen.subtext && (
              <motion.p
                className="mt-4 text-sm leading-relaxed text-white/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
              >
                {screen.subtext}
              </motion.p>
            )}

            {/* Divider */}
            <motion.div
              className="mx-auto my-8 h-px w-16 rounded-full"
              style={{ backgroundColor: config.accent, opacity: 0.4 }}
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            />

            <NextButton onClick={onNext} />
          </div>
        </motion.div>

        {/* Idle hint */}
        <AnimatePresence>
          {isIdle && (
            <motion.p
              className="absolute bottom-24 text-xs text-white/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              toque em qualquer lugar para continuar ✨
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
