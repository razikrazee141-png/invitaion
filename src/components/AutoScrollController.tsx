"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronsDown, Pause } from "lucide-react";

interface AutoScrollControllerProps {
  active: boolean;
}

const SCROLL_SPEED_PX_PER_SEC = 68;
const INITIAL_DELAY_MS = 450;

export function AutoScrollController({ active }: AutoScrollControllerProps) {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const accumYRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  // Start auto-scroll from top once the invitation opens
  useEffect(() => {
    if (!active || userPaused) {
      setIsAutoScrolling(false);
      return;
    }

    const html = document.documentElement;
    const scroller = document.scrollingElement || html;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    scroller.scrollTop = 0;
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prevBehavior;
    accumYRef.current = 0;

    const timer = setTimeout(() => {
      accumYRef.current = scroller.scrollTop || window.scrollY;
      setIsAutoScrolling(true);
    }, INITIAL_DELAY_MS);

    return () => clearTimeout(timer);
  }, [active, userPaused]);

  // Smooth 60fps auto-scroll loop from top to bottom
  useEffect(() => {
    if (!isAutoScrolling) return;

    const html = document.documentElement;
    const scroller = document.scrollingElement || html;
    const prevBehavior = html.style.scrollBehavior;
    // Disable CSS smooth scroll during programmatic per-frame scrolling so frames never cancel
    html.style.scrollBehavior = "auto";

    lastTsRef.current = performance.now();
    accumYRef.current = scroller.scrollTop || window.scrollY;

    const step = (now: number) => {
      const dt = Math.min((now - lastTsRef.current) / 1000, 0.05);
      lastTsRef.current = now;

      const maxScroll = Math.max(
        0,
        scroller.scrollHeight - window.innerHeight
      );

      if (maxScroll > 0 && accumYRef.current >= maxScroll - 1) {
        setIsAutoScrolling(false);
        setUserPaused(true);
        return;
      }

      accumYRef.current = Math.min(
        maxScroll,
        accumYRef.current + SCROLL_SPEED_PX_PER_SEC * dt
      );

      scroller.scrollTop = accumYRef.current;
      window.scrollTo(0, accumYRef.current);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    const stopOnManualScroll = () => {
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
        stopOnManualScroll();
      }
    };

    window.addEventListener("wheel", stopOnManualScroll, { passive: true });
    window.addEventListener("touchmove", stopOnManualScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      html.style.scrollBehavior = prevBehavior;
      window.removeEventListener("wheel", stopOnManualScroll);
      window.removeEventListener("touchmove", stopOnManualScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isAutoScrolling]);

  if (!active) return null;

  const handleToggle = () => {
    if (isAutoScrolling) {
      setIsAutoScrolling(false);
      setUserPaused(true);
    } else {
      const html = document.documentElement;
      const maxScroll = Math.max(
        0,
        html.scrollHeight - window.innerHeight
      );
      if (window.scrollY >= maxScroll - 10) {
        const prev = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        html.style.scrollBehavior = prev;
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
      transition={{ delay: 0.35, duration: 0.3 }}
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
