"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, MapPin, Navigation } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { SectionDivider } from "./GeometricDecor";

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_DATA.venue.mapsUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FAFAF5] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <SectionDivider
            label="Venue & Directions"
            kannadaLabel="ಸಮಾವೇಶದ ಸ್ಥಳ"
          />
          <h2 className="mt-4 font-kannada text-2xl sm:text-4xl font-extrabold text-[#136B36]">
            {EVENT_DATA.venue.nameDisplay}
          </h2>
          <p className="mt-1.5 font-kannada text-sm sm:text-base font-medium text-[#5D6A62]">
            {EVENT_DATA.venue.labelKn}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#B58A28]/35 bg-[#FFFFFF] p-7 sm:p-8 shadow-[0_14px_40px_rgba(24,50,35,0.06)]">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CE1F26]/10 text-[#CE1F26]">
                <MapPin className="h-5 w-5" />
              </div>

              <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#136B36]">
                Conference Venue
              </span>

              <h3 className="mt-2 font-kannada text-2xl sm:text-3xl font-extrabold text-[#183223]">
                {EVENT_DATA.venue.nameDisplay}
              </h3>

              <p className="mt-1.5 font-kannada text-base font-bold text-[#136B36]">
                {EVENT_DATA.venue.nameKn}
              </p>

              <p className="mt-1 text-sm text-[#5D6A62]">
                {EVENT_DATA.venue.category} • Thirthahalli, Karnataka
              </p>

              <div className="mt-6 rounded-2xl border border-[#B58A28]/30 bg-[#FBF4E0] p-4 text-xs sm:text-sm text-[#183223] space-y-1">
                <p className="font-bold text-[#136B36]">
                  {EVENT_DATA.schedule.dateEn}
                </p>
                <p className="font-medium text-[#5D6A62]">
                  Commencement: {EVENT_DATA.schedule.timeDisplay} (IST)
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={EVENT_DATA.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#136B36] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(19,107,54,0.2)] transition hover:bg-[#0f552b]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B58A28]/45 bg-[#FAFAF5] px-5 py-3 text-xs sm:text-sm font-semibold text-[#183223] transition hover:border-[#136B36] hover:text-[#136B36] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#136B36]" />
                    <span className="text-[#136B36]">Map Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#B58A28]" />
                    <span>Copy Google Maps Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#B58A28]/35 bg-[#FFFFFF] p-2 shadow-[0_14px_40px_rgba(24,50,35,0.06)] min-h-[340px] sm:min-h-[420px]">
            <iframe
              title="Western Bay Hotel, Thirthahalli Map"
              src={EVENT_DATA.venue.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[324px] sm:min-h-[404px] rounded-2xl border-0"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
