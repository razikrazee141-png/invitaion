"use client";

import { motion } from "framer-motion";
import { Calendar, CalendarPlus, Clock, Download, ExternalLink, MapPin } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { SectionDivider } from "./GeometricDecor";

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${EVENT_DATA.fullTitleKn} (${EVENT_DATA.subtitleEn})`,
    dates: "20261212T043000Z/20261212T053000Z",
    location: "Western Bay Hotel, Thirthahalli, Karnataka",
    details: `${EVENT_DATA.fullTitleKn}\n${EVENT_DATA.resourcePersons[0].fullKn}\n${EVENT_DATA.resourcePersons[1].fullKn}\nVenue: ${EVENT_DATA.venue.nameDisplay}\nGoogle Maps: ${EVENT_DATA.venue.mapsUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadIcsFile() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Samastha Centenary//Conference Invitation//EN",
    "BEGIN:VEVENT",
    "UID:samastha-centenary-thirthahalli-20261212@conference",
    "DTSTAMP:20261204T000000Z",
    "DTSTART:20261212T043000Z",
    "DTEND:20261212T053000Z",
    `SUMMARY:${EVENT_DATA.fullTitleKn}`,
    `LOCATION:${EVENT_DATA.venue.nameDisplay} (${EVENT_DATA.venue.category})`,
    `DESCRIPTION:${EVENT_DATA.subtitleEn} | Map: ${EVENT_DATA.venue.mapsUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "samastha-centenary-conference-2026.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function EventDetailsSection() {
  const cards = [
    {
      icon: Calendar,
      badgeBg: "bg-[#CE1F26]/10 text-[#CE1F26]",
      label: "Date",
      title: "12 December 2026",
      subtitleKn: `${EVENT_DATA.schedule.dateKn} • ${EVENT_DATA.schedule.dayKn}`,
    },
    {
      icon: Clock,
      badgeBg: "bg-[#136B36]/10 text-[#136B36]",
      label: "Time",
      title: "10:00 AM",
      subtitleKn: `${EVENT_DATA.schedule.timeKn} (IST)`,
    },
    {
      icon: MapPin,
      badgeBg: "bg-[#B58A28]/15 text-[#B58A28]",
      label: "Venue",
      title: "Western Bay, Thirthahalli",
      subtitleKn: `${EVENT_DATA.venue.nameDisplay} • ${EVENT_DATA.venue.category}`,
    },
  ];

  return (
    <section
      id="details"
      className="relative overflow-hidden border-y border-[#B58A28]/25 bg-[#FBF4E0]/75 py-20 sm:py-28"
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
            label="Event Details"
            kannadaLabel="ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು"
          />
          <h2 className="mt-4 font-kannada text-2xl sm:text-4xl font-extrabold text-[#136B36]">
            ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳ
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-[#B58A28]/30 bg-[#FFFFFF] p-7 shadow-[0_12px_34px_rgba(24,50,35,0.06)] transition hover:border-[#136B36]/50"
              >
                <div>
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.badgeBg}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.2em] text-[#5D6A62]">
                    {item.label}
                  </span>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#183223]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-kannada text-sm font-bold text-[#136B36]">
                    {item.subtitleKn}
                  </p>
                </div>

                {idx === 2 && (
                  <div className="mt-6 pt-4 border-t border-[#FBF4E0]">
                    <a
                      href={EVENT_DATA.venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#CE1F26] transition hover:underline"
                    >
                      <span>Open Google Maps Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#136B36] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f552b]"
          >
            <CalendarPlus className="h-4 w-4" />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={downloadIcsFile}
            className="inline-flex items-center gap-2 rounded-full border border-[#B58A28]/45 bg-[#FFFFFF] px-6 py-3 text-xs sm:text-sm font-semibold text-[#183223] shadow-xs transition hover:border-[#136B36] hover:text-[#136B36] cursor-pointer"
          >
            <Download className="h-4 w-4 text-[#136B36]" />
            <span>Download Calendar (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
