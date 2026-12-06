"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music } from "lucide-react";
import { motion } from "framer-motion";

interface AudioControllerProps {
  autoStartSignal: boolean;
  pauseSignal?: number;
}

/**
 * Self-contained Web Audio API ambient Islamic harmonic soundscape.
 * Minimal circular emerald control with smooth rotation while playing.
 */
export function AmbientAudioPlayer({
  autoStartSignal,
  pauseSignal = 0,
}: AudioControllerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedOnceRef = useRef(false);

  const stopSound = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setValueAtTime(
        masterGainRef.current.gain.value,
        now
      );
      masterGainRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
    setTimeout(() => {
      if (ctxRef.current && ctxRef.current.state === "running") {
        ctxRef.current.suspend().catch(() => {});
      }
    }, 520);
    setIsPlaying(false);
  }, []);

  const startSound = useCallback(async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        ctxRef.current = ctx;

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.connect(ctx.destination);
        masterGainRef.current = master;

        const createPad = (freq: number, vol: number) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(420, ctx.currentTime);
          gain.gain.setValueAtTime(vol, ctx.currentTime);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(master);
          osc.start();
        };

        createPad(146.83, 0.22);
        createPad(220.0, 0.14);
        createPad(293.66, 0.08);
      }

      const ctx = ctxRef.current;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      const master = masterGainRef.current;
      if (master) {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.14, now + 1.2);
      }

      const hijazNotes = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 587.33];
      let step = 0;

      const playChime = () => {
        if (!ctxRef.current || !masterGainRef.current) return;
        const c = ctxRef.current;
        if (c.state !== "running") return;

        const now = c.currentTime;
        const osc = c.createOscillator();
        const noteGain = c.createGain();
        const freq =
          hijazNotes[(step * 2 + Math.floor(Math.random() * 2)) % hijazNotes.length];
        step += 1;

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        const filter = c.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(900, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.09, now + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(masterGainRef.current);

        osc.start(now);
        osc.stop(now + 3.5);
      };

      if (intervalRef.current) clearInterval(intervalRef.current);
      playChime();
      intervalRef.current = setInterval(playChime, 3200);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (autoStartSignal && !startedOnceRef.current) {
      startedOnceRef.current = true;
      startSound();
    }
  }, [autoStartSignal, startSound]);

  useEffect(() => {
    if (pauseSignal > 0 && isPlaying) {
      stopSound();
    }
  }, [pauseSignal, isPlaying, stopSound]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggle = () => {
    if (isPlaying) {
      stopSound();
    } else {
      startSound();
    }
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Pause background audio" : "Play background audio"}
      title={isPlaying ? "Pause Audio" : "Play Audio"}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.35, duration: 0.35 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#B58A28]/45 bg-[#136B36] text-white shadow-[0_8px_24px_rgba(19,107,54,0.32)] transition-colors hover:bg-[#0f552b] cursor-pointer"
    >
      <motion.span
        animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
        transition={
          isPlaying
            ? { duration: 6, repeat: Infinity, ease: "linear" }
            : { duration: 0.3 }
        }
        className="flex items-center justify-center"
      >
        <Music className="h-5 w-5 text-white" />
      </motion.span>
      {!isPlaying && (
        <span
          aria-hidden="true"
          className="absolute h-6 w-[1.5px] rotate-45 rounded-full bg-white/85"
        />
      )}
    </motion.button>
  );
}
