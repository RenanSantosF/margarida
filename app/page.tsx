"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { LoadingScreen } from "@/components/screens/LoadingScreen";
import { StoryScreen } from "@/components/screens/StoryScreen";
import { ProposalScreen } from "@/components/screens/ProposalScreen";
import { CelebrationScreen } from "@/components/screens/CelebrationScreen";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ScreenCounter } from "@/components/ui/ScreenCounter";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { TouchParticles } from "@/components/effects/TouchParticles";
import { storyScreens } from "@/data/story";

type Phase = "loading" | "story" | "proposal" | "celebration";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [storyIndex, setStoryIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalStoryScreens = storyScreens.length;
  const currentScreen = storyScreens[storyIndex];

  const handleNext = () => {
    if (storyIndex < totalStoryScreens - 1) {
      setDirection(1);
      setStoryIndex((i) => i + 1);
    } else {
      setPhase("proposal");
    }
  };

  const progressCurrent = storyIndex + 1;
  const progressTotal = totalStoryScreens;
  const screensLeft = totalStoryScreens - progressCurrent;

  return (
    <>
      <CustomCursor />
      <TouchParticles />

      <main className="relative h-full w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {phase === "loading" && (
            <motion.div key="loading" className="h-full w-full">
              <LoadingScreen onComplete={() => setPhase("story")} />
            </motion.div>
          )}

          {phase === "story" && currentScreen && (
            <motion.div key={`story-${storyIndex}`} className="h-full w-full">
              {/* Progress UI */}
              <ProgressBar current={progressCurrent} total={progressTotal} />
              <ScreenCounter
                current={progressCurrent}
                total={progressTotal}
              />

              {/* Remaining hint */}
              {screensLeft > 0 && (
                <motion.div
                  className="fixed left-4 top-6 z-40"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-white/40"
                    style={{ backgroundColor: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)" }}
                  >
                    {progressCurrent}/{progressTotal}
                  </div>
                </motion.div>
              )}

              <StoryScreen
                screen={currentScreen}
                onNext={handleNext}
                direction={direction}
              />
            </motion.div>
          )}

          {phase === "proposal" && (
            <motion.div key="proposal" className="h-full w-full">
              <ProposalScreen onYes={() => setPhase("celebration")} />
            </motion.div>
          )}

          {phase === "celebration" && (
            <motion.div key="celebration" className="h-full w-full">
              <CelebrationScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
