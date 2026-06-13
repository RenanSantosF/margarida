"use client";

export function useVibration() {
  const vibrate = (pattern: number | number[]) => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(pattern);
    }
  };

  const vibrateShort = () => vibrate(50);
  const vibrateMedium = () => vibrate(100);
  const vibrateCelebration = () => vibrate([100, 50, 100, 50, 200]);
  const vibrateNoButton = () => vibrate([30, 20, 30]);

  return { vibrate, vibrateShort, vibrateMedium, vibrateCelebration, vibrateNoButton };
}
