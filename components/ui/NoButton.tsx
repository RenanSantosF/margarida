"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { useNoButton } from "@/hooks/useNoButton";
import { useVibration } from "@/hooks/useVibration";

interface NoButtonProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export function NoButton({ containerRef }: NoButtonProps) {
  const { position, rotation, phrase, showPhrase, flee } = useNoButton(containerRef);
  const { vibrateNoButton } = useVibration();

  // Initialize position after mount
  useEffect(() => {
    const t = setTimeout(() => flee(), 100);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFlee = () => {
    flee();
    vibrateNoButton();
  };

  if (!position) return null;

  return (
    <>
      {/* Floating phrase — fixed to viewport center-ish */}
      <AnimatePresence>
        {showPhrase && (
          <motion.div
            className="pointer-events-none fixed bottom-32 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-2xl border border-white/10 bg-black/60 px-4 py-2 text-sm text-white/70 backdrop-blur-md"
            initial={{ opacity: 0, y: 10, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.85 }}
            transition={{ duration: 0.25 }}
          >
            {phrase}
          </motion.div>
        )}
      </AnimatePresence>

      {/* The runaway button — absolutely positioned in container */}
      <motion.button
        className="absolute rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/45 backdrop-blur-sm select-none"
        style={{ top: 0, left: 0 }}
        animate={{
          x: position.x,
          y: position.y,
          rotate: rotation,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 22 }}
        onHoverStart={handleFlee}
        onTouchStart={(e) => {
          e.preventDefault();
          handleFlee();
        }}
        onClick={(e) => {
          e.preventDefault();
          handleFlee();
        }}
        aria-label="Não (botão que foge)"
        whileTap={{ scale: 1.15, rotate: rotation + 20 }}
      >
        Não 🙈
      </motion.button>
    </>
  );
}
