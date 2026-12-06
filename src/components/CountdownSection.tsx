"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { SectionDivider } from "./GeometricDecor";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

const TARGET_MS = new Date(EVENT_DATA.schedule.isoTargetIST).getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, started: false };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(computeTimeLeft());
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { labelEn: "Days", labelKn: "ದಿನಗಳು", value: timeLeft.days, accent: "text-[#CE1F26]" },
    { labelEn: "Hours", labelKn: "ಗಂಟೆಗಳು", value: timeLeft.hours, accent: "text-[#136B36]" },
    { labelEn: "Minutes", labelKn: "ನಿಮಿಷಗಳು", value: timeLeft.minutes, accent: "text-[#136B36]" },
    { labelEn: "Seconds", labelKn: "ಸೆಕೆಂಡುಗಳು", value: timeLeft.seconds, accent: "text-[#B58A28]" },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[#FAFAF5] py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <SectionDivider
            label="Countdown"
            kannadaLabel="ಸಮಾವೇಶಕ್ಕೆ ಉಳಿದಿರುವ ಸಮಯ"
          />

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B58A28]/35 bg-[#FBF4E0] px-4 py-1.5 text-xs font-semibold text-[#183223]">
            <Clock className="h-3.5 w-3.5 text-[#136B36]" />
            <span>12 December 2026 • 10:00 AM IST (Asia/Kolkata)</span>
          </p>
        </motion.div>

        {mounted && timeLeft.started ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-10 max-w-xl rounded-3xl border border-[#136B36]/35 bg-[#FFFFFF] p-8 shadow-[0_14px_40px_rgba(24,50,35,0.07)]"
          >
            <h2 className="font-kannada text-2xl sm:text-3xl font-extrabold text-[#136B36]">
              ಸಮಾವೇಶವು ಪ್ರಾರಂಭವಾಗಿದೆ
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#183223]">
              The Conference Has Begun • Alhamdulillah
            </p>
            <p className="mt-1.5 font-kannada text-sm text-[#5D6A62]">
              {EVENT_DATA.venue.nameDisplay}
            </p>
          </motion.div>
        ) : (
          <div
            role="timer"
            aria-live="polite"
            className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5"
          >
            {blocks.map((block, idx) => (
              <motion.div
                key={block.labelEn}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#B58A28]/30 bg-[#FFFFFF] p-6 shadow-[0_10px_30px_rgba(24,50,35,0.06)] transition hover:border-[#136B36]/50"
              >
                <div className={`tabular-nums text-4xl sm:text-5xl font-extrabold tracking-tight ${block.accent}`}>
                  {mounted ? String(block.value).padStart(2, "0") : "--"}
                </div>
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5D6A62]">
                  {block.labelEn}
                </div>
                <div className="mt-0.5 font-kannada text-xs font-semibold text-[#183223]/80">
                  {block.labelKn}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
