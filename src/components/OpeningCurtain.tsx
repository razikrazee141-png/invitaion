"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pointer } from "lucide-react";
import { EVENT_DATA } from "@/data/event";

interface OpeningCurtainProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningCurtain({ isOpen, onOpen }: OpeningCurtainProps) {
  const [revealing, setRevealing] = useState(false);

  const handleLogoClick = () => {
    if (revealing) return;
    setRevealing(true);
    // Trigger immediately inside user click so video autoplay with sound unlocks
    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-cover"
          initial={{ opacity: 1 }}
          animate={revealing ? { opacity: 0 } : { opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#FAFAF5] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Tap Samastha Centenary Logo to Open Invitation"
        >
          {/* Poster Faint 8-Point Star Lattice */}
          <div
            aria-hidden="true"
            className="poster-star-pattern pointer-events-none fixed inset-0"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-[2rem] border border-[#B58A28]/35 bg-[#FFFFFF] px-6 py-9 sm:px-10 sm:py-11 text-center shadow-[0_24px_70px_rgba(24,50,35,0.09)]"
          >
            {/* Top Centenary Banner from Official Poster */}
            <img
              src={EVENT_DATA.assets.centenaryHeader}
              alt="Samastha Centenary 100 Years"
              className="mx-auto h-10 sm:h-12 w-auto object-contain"
            />

            <div className="mx-auto my-4 h-px w-full max-w-xs border-b-2 border-dotted border-[#5AA897]/50" />

            {/* Bismillah */}
            <p
              className="font-arabic text-2xl sm:text-3xl text-[#183223]"
              dir="rtl"
              lang="ar"
            >
              {EVENT_DATA.bismillahArabic}
            </p>

            {/* Kannada Event Title matching Poster Colors */}
            <h1 className="mt-4 font-kannada font-extrabold tracking-tight">
              <span className="block text-lg sm:text-xl font-bold text-[#B58A28]">
                {EVENT_DATA.titleLines.line2}
              </span>
              <span className="mt-1 block text-2xl sm:text-3xl leading-snug text-[#136B36]">
                {EVENT_DATA.titleLines.line3}
              </span>
              <span className="mt-0.5 block text-xl sm:text-2xl font-bold text-[#B58A28]">
                {EVENT_DATA.titleLines.line4}
              </span>
            </h1>

            {/* Poster Signature Date & Time Pill (Red 12 + Green 10.00 am) */}
            <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-[#B58A28]/25 bg-[#FBF4E0]/75 px-4 py-2.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#CE1F26] text-2xl font-extrabold text-white shadow-xs">
                {EVENT_DATA.schedule.dayNumber}
              </span>
              <div className="text-left leading-tight">
                <span className="block font-kannada text-xs font-bold text-[#183223]">
                  {EVENT_DATA.schedule.monthYearKn} • {EVENT_DATA.schedule.dayKn}
                </span>
                <span className="mt-1 inline-block rounded-md bg-[#136B36] px-2.5 py-0.5 text-xs font-bold text-white">
                  {EVENT_DATA.schedule.timePoster}
                </span>
              </div>
            </div>

            {/* Clickable Logo Button with Finger Pointer & "Click Here" Message */}
            <div className="mt-7 flex flex-col items-center">
              <motion.button
                type="button"
                onClick={handleLogoClick}
                aria-label="Click Here to Open Invitation"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-3xl border-2 border-[#136B36]/45 bg-[#FFFFFF] p-3 shadow-[0_14px_36px_rgba(19,107,54,0.18)] transition group-hover:border-[#CE1F26] group-hover:shadow-[0_16px_42px_rgba(206,31,38,0.22)] group-focus-visible:ring-4 group-focus-visible:ring-[#136B36]/30">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-[1.75rem] border border-[#B58A28]/50 animate-pulse"
                  />
                  <img
                    src={EVENT_DATA.assets.logo}
                    alt="Click Samastha Centenary Logo to Open Invitation"
                    className="h-full w-full rounded-2xl object-contain transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Animated Finger Pointer Icon */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ y: [0, -6, 0], x: [0, -3, 0], scale: [1, 0.92, 1] }}
                    transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFFFFF] bg-[#CE1F26] text-white shadow-[0_6px_18px_rgba(206,31,38,0.38)]"
                  >
                    <Pointer className="h-5 w-5 -rotate-12" />
                  </motion.span>
                </div>

                {/* "Click Here" Badge attached to Logo */}
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#B58A28]/45 bg-[#136B36] px-5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-sm transition group-hover:bg-[#CE1F26]">
                  <span>Click Here</span>
                </span>
              </motion.button>

              <p className="mt-2 font-kannada text-xs font-semibold text-[#5D6A62]">
                ಆಮಂತ್ರಣ ತೆರೆಯಲು ಲೋಗೋ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
