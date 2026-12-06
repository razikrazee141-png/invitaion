"use client";

import { motion } from "framer-motion";
import { MapPin, Mic } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { IslamicStar, SectionDivider } from "./GeometricDecor";

export function ResourcePersonSection() {
  return (
    <section
      id="resource-person"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="poster-star-pattern pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <SectionDivider
            label="Resource Persons"
            kannadaLabel="ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿಗಳು"
          />
          <h2 className="mt-4 font-kannada text-2xl sm:text-4xl font-extrabold text-[#136B36]">
            ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿಗಳು
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {EVENT_DATA.resourcePersons.map((person, idx) => {
            const isGold = person.cardTheme === "gold";
            return (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className={`relative overflow-hidden rounded-3xl border shadow-[0_18px_50px_rgba(24,50,35,0.08)] ${
                  isGold
                    ? "border-[#B58A28]/50 bg-[#FBF4E0]"
                    : "border-[#136B36]/35 bg-[#FAFAF5]"
                }`}
              >
                {/* Portrait Canvas matching Poster 3 & Poster 4 */}
                <div
                  className={`relative flex items-end justify-center pt-6 px-4 h-72 sm:h-80 overflow-hidden ${
                    isGold
                      ? "bg-gradient-to-b from-[#FAF3DC] via-[#F2E4BC] to-[#C89D46]/35 pb-4"
                      : "bg-gradient-to-b from-[#EFF6F2] via-[#E1EFE7] to-[#136B36]/15"
                  }`}
                >
                  {isGold ? (
                    <div className="h-60 w-60 sm:h-68 sm:w-68 overflow-hidden arch-frame border-2 border-[#B58A28]/60 shadow-lg">
                      <img
                        src={person.image}
                        alt={person.fullKn}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <img
                      src={person.image}
                      alt={person.fullKn}
                      className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-md"
                    />
                  )}
                </div>

                {/* Signature Poster Ribbon Banner */}
                <div
                  className={`px-6 py-6 text-center ${
                    isGold
                      ? "bg-[#B58A28] text-white"
                      : "bg-[#136B36] text-white"
                  }`}
                >
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 font-kannada text-xs font-bold text-[#FBF4E0]">
                    <Mic className="h-3.5 w-3.5" />
                    <span>{person.labelKn}</span>
                  </div>

                  <h3 className="mt-3 font-kannada text-2xl sm:text-3xl font-extrabold text-white">
                    {person.nameKn}
                  </h3>

                  <div className="mt-2 inline-flex items-center gap-1.5 font-kannada text-base sm:text-lg font-bold text-[#FBF4E0]">
                    <MapPin className="h-4 w-4" />
                    <span>{person.regionKn}</span>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 opacity-70">
                    <span className="h-px w-10 bg-white/60" />
                    <IslamicStar className="h-3.5 w-3.5" stroke="#FFFFFF" />
                    <span className="h-px w-10 bg-white/60" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
