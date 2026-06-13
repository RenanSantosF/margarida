"use client";

import { useCallback, useRef, useState } from "react";
import { randomBetween, randomItem } from "@/lib/utils";
import { noButtonPhrases } from "@/data/story";

interface Position {
  x: number;
  y: number;
}

export function useNoButton(containerRef: React.RefObject<HTMLElement | null>) {
  const [position, setPosition] = useState<Position | null>(null);
  const [phrase, setPhrase] = useState("");
  const [showPhrase, setShowPhrase] = useState(false);
  const [rotation, setRotation] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flee = useCallback(() => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const btnW = 96;
    const btnH = 44;
    const padding = 24;

    const newX = randomBetween(padding, rect.width - btnW - padding);
    const newY = randomBetween(padding, rect.height - btnH - padding);
    const newRot = randomBetween(-25, 25);

    setPosition({ x: newX, y: newY });
    setRotation(newRot);
    setPhrase(randomItem(noButtonPhrases));
    setShowPhrase(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShowPhrase(false), 2200);
  }, [containerRef]);

  return { position, rotation, phrase, showPhrase, flee };
}
