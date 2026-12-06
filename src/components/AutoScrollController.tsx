"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronsDown, Pause } from "lucide-react";

interface AutoScrollControllerProps {
  active: boolean;
}

const SCROLL_SPEED_PX_PER_SEC = 44;
const INITIAL_DELAY_MS = 2200;

export function AutoScrollController({ active }: AutoScrollControllerProps) {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const accumYRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  // Start auto-scroll shortly after invitation opens unless user paused
  useEffect(() => {
    if (!active || userPaused) {
      setIsAutoScrolling(false);
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setTimeout(() => {
      accumYRef.current = window.scrollY;
      setIsAutoScrolling(true);
    }, INITIAL_DELAY_MS);

    return () => clearTimeout(timer);
  }, [active, userPaused]);

  // Run smooth 60fps auto-scroll loop
  useEffect(() => {
    if (!isAutoScrolling) return;

    lastTsRef.current = performance.now();
    accumYRef.current = window.scrollY;

    const step = (now: number) => {
      const dt = Math.min((now - lastTsRef.current) / 1000, 0.05);
      lastTsRef.current = now;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      if (accumYRef.current >= maxScroll - 2) {
        setIsAutoScrolling(false);
        setUserPaused(true);
        return;
      }

      accumYRef.current = Math.min(
        maxScroll,
        accumYRef.current + SCROLL_SPEED_PX_PER_SEC * dt
      );

      // Use instant behavior per-frame so CSS scroll-behavior: smooth doesn't cause jitter
      window.scrollTo({
        top: accumYRef.current,
        behavior: "instant" as ScrollBehavior,
      });

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    const stopOnUserInteraction = () => {
      setIsAutoScrolling(false);
      setUserPaused(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        [
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Space",
          "Home",
          "End",
        ].includes(e.code)
      ) {
        stopOnUserInteraction();
      }
    };

    window.addEventListener("wheel", stopOnUserInteraction, { passive: true });
    window.addEventListener("touchstart", stopOnUserInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", onKeyDown, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("wheel", stopOnUserInteraction);
      window.removeEventListener("touchstart", stopOnUserInteraction);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isAutoScrolling]);

  if (!active) return null;

  const handleToggle = () => {
    if (isAutoScrolling) {
      setIsAutoScrolling(false);
      setUserPaused(true);
    } else {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 10) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        accumYRef.current = 0;
      } else {
        accumYRef.current = window.scrollY;
      }
      setUserPaused(false);
      setIsAutoScrolling(true);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      aria-pressed={isAutoScrolling}
      aria-label={
        isAutoScrolling ? "Pause auto scroll" : "Enable auto scroll"
      }
      title={isAutoScrolling ? "Pause Auto Scroll" : "Resume Auto Scroll"}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.35 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="no-print fixed bottom-20 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#B58A28]/45 bg-[#FFFFFF]/95 text-[#136B36] shadow-[0_8px_24px_rgba(24,50,35,0.16)] backdrop-blur-md transition-colors hover:border-[#136B36] hover:bg-[#FBF4E0] cursor-pointer"
    >
      {isAutoScrolling ? (
        <Pause className="h-4.5 w-4.5" />
      ) : (
        <ChevronsDown className="h-5 w-5" />
      )}
    </motion.button>
  );
}
