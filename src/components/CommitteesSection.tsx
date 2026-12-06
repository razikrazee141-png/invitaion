"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { IslamicStar, SectionDivider } from "./GeometricDecor";

export function CommitteesSection() {
  return (
    <section
      id="committees"
      className="relative overflow-hidden border-y border-[#B58A28]/25 bg-[#FBF4E0]/75 py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <SectionDivider
            label="Organising Committees"
            kannadaLabel="ಆಯೋಜಕ ಸಮಿತಿಗಳು"
          />
          <h2 className="mt-4 font-kannada text-2xl sm:text-4xl font-extrabold text-[#136B36]">
            ಆಯೋಜಕರು
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EVENT_DATA.organisers.map((org, idx) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="relative overflow-hidden rounded-2xl border border-[#B58A28]/35 bg-[#FFFFFF] p-8 text-center shadow-[0_12px_36px_rgba(24,50,35,0.06)] transition hover:border-[#136B36]/50"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#CE1F26] via-[#B58A28] to-[#136B36]" />

              <IslamicStar
                className="absolute top-4 left-4 h-4 w-4 opacity-50"
                stroke="#B58A28"
              />
              <IslamicStar
                className="absolute bottom-4 right-4 h-4 w-4 opacity-50"
                stroke="#B58A28"
              />

              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#CE1F26]/10 text-[#CE1F26]">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <span className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5D6A62]">
                {org.roleEn}
              </span>

              <h3 className="mt-2 font-kannada text-xl sm:text-2xl font-extrabold text-[#136B36] leading-snug">
                {org.nameKn}
              </h3>

              <div className="mx-auto mt-5 h-px w-16 bg-[#B58A28]/50" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
