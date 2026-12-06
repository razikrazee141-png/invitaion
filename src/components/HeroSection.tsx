"use client";

import type { RefObject } from "react";
import { motion } from "framer-motion";
import { ArrowDown, FileImage, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { EVENT_DATA } from "@/data/event";

interface HeroSectionProps {
  onOpenPoster: () => void;
  videoRef: RefObject<HTMLVideoElement | null>;
  videoPlaying: boolean;
  videoMuted: boolean;
  onToggleVideoPlay: () => void;
  onToggleVideoMute: () => void;
  onVideoPlayStateChange: (playing: boolean) => void;
}

export function HeroSection({
  onOpenPoster,
  videoRef,
  videoPlaying,
  videoMuted,
  onToggleVideoPlay,
  onToggleVideoMute,
  onVideoPlayStateChange,
}: HeroSectionProps) {
  return (
    <section
      id="event"
      className="relative overflow-hidden bg-[#FAFAF5] pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Poster Faint 8-Point Star Lattice */}
      <div
        aria-hidden="true"
        className="poster-star-pattern pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Official Centenary Header Banner from Poster 1 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center"
        >
          <p
            className="font-arabic text-xl sm:text-2xl text-[#B58A28]"
            dir="rtl"
            lang="ar"
          >
            {EVENT_DATA.bismillahArabic}
          </p>

          <img
            src={EVENT_DATA.assets.centenaryHeader}
            alt="Samastha Centenary 100 Years Conference"
            className="mt-3 h-11 sm:h-14 w-auto object-contain"
          />

          <div className="mt-3 h-px w-full max-w-md border-b-2 border-dotted border-[#5AA897]/55" />
        </motion.div>

        {/* Main Poster-Themed Masthead + Autoplay Speech Video */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left 7 Cols: Official Poster Title, Date Block, Flag & SMA Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <h1 className="font-kannada font-extrabold tracking-tight">
              <span className="block text-xl sm:text-3xl font-bold text-[#B58A28]">
                {EVENT_DATA.titleLines.line1} • {EVENT_DATA.titleLines.line2}
              </span>
              <span className="mt-1.5 block text-3xl sm:text-5xl md:text-[3.25rem] leading-[1.25] text-[#136B36]">
                {EVENT_DATA.titleLines.line3}
              </span>
              <span className="mt-1 block text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#B58A28]">
                {EVENT_DATA.titleLines.line4}
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-base font-medium text-[#5D6A62]">
              {EVENT_DATA.subtitleEn}
            </p>

            {/* Poster Signature Date & Time + Venue Row */}
            <div className="mt-7 flex flex-col sm:flex-row items-center lg:items-start gap-5 rounded-3xl border border-[#B58A28]/30 bg-[#FFFFFF] p-5 shadow-[0_12px_36px_rgba(24,50,35,0.06)]">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#CE1F26] text-3xl font-extrabold text-white shadow-sm">
                  {EVENT_DATA.schedule.dayNumber}
                </span>
                <div className="text-left">
                  <span className="block font-kannada text-sm font-bold text-[#183223]">
                    {EVENT_DATA.schedule.monthYearKn}
                  </span>
                  <span className="block font-kannada text-sm font-bold text-[#183223]">
                    {EVENT_DATA.schedule.dayKn}
                  </span>
                  <span className="mt-1 inline-block rounded-lg bg-[#136B36] px-3 py-0.5 text-xs font-bold text-white">
                    {EVENT_DATA.schedule.timePoster}
                  </span>
                </div>
              </div>

              <div className="hidden sm:block h-14 w-px bg-[#B58A28]/25" />

              <div className="text-center sm:text-left">
                <span className="block font-kannada text-sm font-bold text-[#183223]">
                  {EVENT_DATA.venue.labelKn}
                </span>
                <span className="mt-1 block font-kannada text-lg sm:text-xl font-extrabold text-[#136B36]">
                  {EVENT_DATA.venue.nameDisplay}
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[#B58A28]">
                  {EVENT_DATA.schedule.dateEn}
                </span>
              </div>
            </div>

            {/* Dual Logos & Samastha Flag Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-[#B58A28]/25 bg-[#FBF4E0] px-4 py-2">
                <img
                  src={EVENT_DATA.assets.logo}
                  alt="Samastha Centenary"
                  className="h-11 w-11 rounded-xl object-contain"
                />
                <img
                  src={EVENT_DATA.assets.smaLogo}
                  alt="SMA Karnataka"
                  className="h-11 w-11 object-contain"
                />
                <img
                  src={EVENT_DATA.assets.flag}
                  alt="Samastha Flag"
                  className="h-11 w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#136B36] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f552b]"
                >
                  <span>View Invitation</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenPoster}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CE1F26]/40 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#CE1F26] transition hover:bg-[#CE1F26] hover:text-white cursor-pointer"
                >
                  <FileImage className="h-4 w-4" />
                  <span>All 4 Posters</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Cols: Autoplaying Guest Speech Video (Full Frame As-Is, Zero Cropping) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-[360px] rounded-2xl border-2 border-[#B58A28]/45 bg-[#FBF4E0] p-2.5 shadow-[0_20px_55px_rgba(24,50,35,0.12)]">
              <div className="flex items-center justify-between px-1.5 pb-2">
                <div className="leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#CE1F26]">
                    {EVENT_DATA.resourcePerson.labelKn}
                  </span>
                  <span className="font-kannada text-sm font-extrabold text-[#136B36]">
                    {EVENT_DATA.resourcePerson.nameKn}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onToggleVideoPlay}
                    aria-label={videoPlaying ? "Pause speech video" : "Play speech video"}
                    className="inline-flex items-center gap-1 rounded-full bg-[#CE1F26] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#b0181f] cursor-pointer"
                  >
                    {videoPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onToggleVideoMute}
                    aria-label={videoMuted ? "Unmute speech video" : "Mute speech video"}
                    className="inline-flex items-center gap-1 rounded-full bg-[#136B36] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#0f552b] cursor-pointer"
                  >
                    {videoMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Unmute</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Audio On</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="w-full bg-black">
                <video
                  ref={videoRef}
                  src={EVENT_DATA.assets.guestSpeechVideo}
                  controls
                  playsInline
                  preload="auto"
                  onPlay={() => onVideoPlayStateChange(true)}
                  onPause={() => onVideoPlayStateChange(false)}
                  onEnded={() => onVideoPlayStateChange(false)}
                  className="block w-full h-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dignitaries Collage Card from Poster 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-14 max-w-3xl text-center"
        >
          <span className="inline-block rounded-full border border-[#B58A28]/35 bg-[#FBF4E0] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#136B36]">
            Conference Leadership & Dignitaries
          </span>
          <div className="mt-4 overflow-hidden rounded-3xl border border-[#B58A28]/30 bg-white p-3 sm:p-5 shadow-[0_16px_45px_rgba(24,50,35,0.07)]">
            <img
              src={EVENT_DATA.assets.dignitariesCard}
              alt="Samastha Centenary Conference Dignitaries"
              className="mx-auto h-auto w-full max-w-xl object-contain"
            />
            <p className="mt-3 text-xs sm:text-sm font-bold tracking-wider text-[#183223]">
              {EVENT_DATA.organisersFooterEn}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
