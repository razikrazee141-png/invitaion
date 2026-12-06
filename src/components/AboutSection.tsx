"use client";

import { motion } from "framer-motion";
import { Award, Building2, FileImage, Mic, Users } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { SectionDivider } from "./GeometricDecor";

interface AboutSectionProps {
  onOpenPoster: () => void;
}

export function AboutSection({ onOpenPoster }: AboutSectionProps) {
  const pillars = [
    {
      icon: Award,
      label: "Samastha Centenary",
      textKn: `${EVENT_DATA.titleLines.line1} • ${EVENT_DATA.centenaryTaglineKn}`,
    },
    {
      icon: Users,
      label: "District Conference",
      textKn: `${EVENT_DATA.titleLines.line2} ${EVENT_DATA.titleLines.line3} ${EVENT_DATA.titleLines.line4}`,
    },
    {
      icon: Mic,
      label: "Resource Persons",
      textKn: `${EVENT_DATA.resourcePersons[0].fullKn} • ${EVENT_DATA.resourcePersons[1].fullKn}`,
    },
    {
      icon: Building2,
      label: "Venue",
      textKn: `${EVENT_DATA.venue.nameDisplay} (${EVENT_DATA.venue.category})`,
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[#B58A28]/25 bg-[#FBF4E0]/70 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="poster-star-pattern pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="flex flex-col items-start">
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#CE1F26]">
                Conference Overview
              </span>
              <h2 className="mt-3 font-kannada text-2xl sm:text-4xl font-extrabold text-[#136B36] leading-snug">
                {EVENT_DATA.fullTitleKn}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5D6A62] leading-relaxed max-w-xl">
                An official Shivamogga district gathering of Mohalla
                representatives and Ulama convened under the Samastha Centenary
                celebrations.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-l-2 border-[#B58A28]/55 pl-5 sm:pl-6">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="flex items-start gap-3.5"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#136B36]/10 text-[#136B36]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D6A62]">
                        {item.label}
                      </span>
                      <p className="font-kannada text-sm sm:text-base font-bold text-[#183223]">
                        {item.textKn}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenPoster}
                className="inline-flex items-center gap-2 rounded-full border border-[#136B36]/40 bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#136B36] shadow-xs transition hover:bg-[#136B36] hover:text-white cursor-pointer"
              >
                <FileImage className="h-4 w-4" />
                <span>View All 4 Official Posters</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-[#B58A28]/35 bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_20px_55px_rgba(24,50,35,0.08)]">
              <SectionDivider
                label="Official Heritage & Flag"
                kannadaLabel={EVENT_DATA.centenaryTaglineKn}
              />

              <div className="mt-6 flex flex-col items-center gap-6">
                <img
                  src={EVENT_DATA.assets.flag}
                  alt="Samastha Official Flag"
                  className="h-40 sm:h-48 w-auto object-contain drop-shadow-sm"
                />

                <div className="w-full border-t border-[#B58A28]/25 pt-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={EVENT_DATA.assets.smaLogo}
                      alt="SMA Karnataka"
                      className="h-10 w-10 object-contain"
                    />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#CE1F26]">
                        1926 – 2026
                      </span>
                      <span className="font-kannada text-sm font-bold text-[#136B36]">
                        {EVENT_DATA.titleLines.line1}
                      </span>
                    </div>
                  </div>
                  <img
                    src={EVENT_DATA.assets.architecture}
                    alt="Islamic Architectural Motif"
                    className="h-16 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
