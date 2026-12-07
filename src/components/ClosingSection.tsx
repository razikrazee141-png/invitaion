"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Check, Copy, Printer, Share2 } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { IslamicStar } from "./GeometricDecor";

interface ClosingSectionProps {
  onShareWhatsApp: () => void;
  shareMessage: string;
}

export function ClosingSection({
  onShareWhatsApp,
  shareMessage,
}: ClosingSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#B58A28]/25 bg-[#FBF4E0] pt-20 pb-16 sm:pt-24 sm:pb-20">
      <div
        aria-hidden="true"
        className="poster-star-pattern pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[2rem] border border-[#B58A28]/40 bg-[#FFFFFF] shadow-[0_20px_60px_rgba(24,50,35,0.08)]"
        >
          <div className="px-6 py-10 sm:px-12 sm:py-12">
            <p
              className="font-arabic text-2xl sm:text-3xl text-[#183223]"
              dir="rtl"
              lang="ar"
            >
              {EVENT_DATA.bismillahArabic}
            </p>
            <p
              className="mt-1 font-arabic text-lg sm:text-xl text-[#B58A28]"
              dir="rtl"
              lang="ar"
            >
              {EVENT_DATA.alhamdulillahArabic}
            </p>

            <div className="my-6 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#B58A28]/65" />
              <IslamicStar className="h-5 w-5" stroke="#B58A28" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#B58A28]/65" />
            </div>

            <div className="flex items-center justify-center gap-4">
              <img
                src={EVENT_DATA.assets.logo}
                alt="Samastha Centenary"
                className="h-14 w-14 rounded-2xl object-contain border border-[#B58A28]/30 bg-white p-1"
              />
              <img
                src={EVENT_DATA.assets.smaLogo}
                alt="SMA Karnataka"
                className="h-14 w-14 object-contain"
              />
            </div>

            <h2 className="mt-5 font-kannada text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#136B36] leading-snug">
              {EVENT_DATA.fullTitleKn}
            </h2>

            <p className="mt-3 text-sm sm:text-base font-bold text-[#CE1F26]">
              {EVENT_DATA.schedule.dateEn} • {EVENT_DATA.schedule.timeDisplay}
            </p>
            <p className="mt-1 font-kannada text-base sm:text-lg font-bold text-[#183223]">
              {EVENT_DATA.venue.nameDisplay}
            </p>

            <p className="mx-auto mt-6 max-w-xl font-kannada text-sm sm:text-base leading-relaxed text-[#183223]">
              ಸರ್ವರಿಗೂ ಹೃತ್ಪೂರ್ವಕ ಆದರದ ಸ್ವಾಗತ.
              <span className="mt-1.5 block font-sans text-xs sm:text-sm font-normal text-[#5D6A62]">
                We warmly invite all Mohalla representatives and Ulama to honour
                this conference with your esteemed presence.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onShareWhatsApp}
                className="inline-flex items-center gap-2 rounded-full bg-[#136B36] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f552b] cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
                <span>Share on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleCopyInvite}
                className="inline-flex items-center gap-2 rounded-full border border-[#B58A28]/45 bg-[#FAFAF5] px-6 py-3 text-xs sm:text-sm font-semibold text-[#183223] transition hover:border-[#136B36] hover:text-[#136B36] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#136B36]" />
                    <span className="text-[#136B36]">Invitation Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#B58A28]" />
                    <span>Copy Invitation</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-[#B58A28]/45 bg-[#FAFAF5] px-5 py-3 text-xs sm:text-sm font-semibold text-[#183223] transition hover:border-[#136B36] hover:text-[#136B36] cursor-pointer"
              >
                <Printer className="h-4 w-4 text-[#136B36]" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* Signature Poster 2 Crimson Bottom Organisers Band */}
          <div className="bg-[#CE1F26] px-6 py-5 text-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-kannada text-sm sm:text-base font-bold">
              {EVENT_DATA.organisers.map((org) => (
                <div key={org.id}>{org.nameKn}</div>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] font-semibold tracking-[0.18em] text-white/90">
              {EVENT_DATA.organisersFooterEn}
            </p>
          </div>
        </motion.div>

        <div className="mt-8 flex items-center justify-center">
          <a
            href="#event"
            className="inline-flex items-center gap-2 rounded-full border border-[#B58A28]/40 bg-[#FFFFFF] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#183223] shadow-xs transition hover:border-[#136B36] hover:text-[#136B36]"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#136B36]" />
            <span>Back to Top</span>
          </a>
        </div>

        <div className="mt-10 mx-auto max-w-md rounded-2xl border border-[#B58A28]/45 bg-[#FFFFFF] px-6 py-5 shadow-[0_12px_36px_rgba(24,50,35,0.09)]">
          <div className="flex flex-col items-center gap-3">
            <img
              src={EVENT_DATA.assets.techmithraLogo}
              alt="TechMithra - Friendly to Everyone"
              className="h-16 sm:h-20 w-auto object-contain"
            />

            <div className="flex items-center justify-center gap-2.5">
              <p className="text-xs sm:text-sm font-semibold text-[#5D6A62]">
                Built by{" "}
                <span className="font-extrabold text-[#136B36]">TechMithra</span>
              </p>
              <a
                href="https://wa.me/918660946769"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact TechMithra on WhatsApp"
                title="WhatsApp TechMithra"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition hover:scale-110 hover:bg-[#1fb858]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.89 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </a>
            </div>

            <div className="h-px w-24 bg-[#B58A28]/35" />

            <p className="text-xs sm:text-sm font-bold text-[#183223]">
              Muhammed Razik, Sadath Shimoga and Akbar Shimoga
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
