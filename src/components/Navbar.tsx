"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Share2, X } from "lucide-react";
import { EVENT_DATA } from "@/data/event";

interface NavbarProps {
  onOpenPoster: () => void;
  onShareWhatsApp: () => void;
}

const NAV_LINKS = [
  { href: "#event", label: "Event" },
  { href: "#about", label: "About" },
  { href: "#resource-person", label: "Resource Person" },
  { href: "#details", label: "Details" },
  { href: "#venue", label: "Venue" },
];

export function Navbar({ onOpenPoster, onShareWhatsApp }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#B58A28]/25 bg-[#FAFAF5]/95 py-2.5 shadow-[0_4px_24px_rgba(24,50,35,0.06)] backdrop-blur-md"
          : "bg-[#FAFAF5]/85 py-3 backdrop-blur-sm border-b border-[#B58A28]/15"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#event" className="flex items-center gap-2.5 group">
          <img
            src={EVENT_DATA.assets.logo}
            alt="Samastha Centenary"
            className="h-9 w-9 rounded-xl object-contain border border-[#B58A28]/30 bg-white p-0.5 shadow-xs transition group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-kannada text-sm font-bold text-[#136B36]">
              {EVENT_DATA.titleLines.line1}
            </span>
            <span className="hidden sm:block text-[11px] font-semibold text-[#5D6A62]">
              12 Dec 2026 • {EVENT_DATA.schedule.timePoster}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#183223]/85 transition-colors hover:text-[#136B36]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPoster}
            className="hidden sm:inline-flex items-center rounded-full border border-[#B58A28]/45 bg-white px-4 py-1.5 text-xs font-semibold text-[#183223] transition hover:border-[#136B36] hover:text-[#136B36] cursor-pointer"
          >
            Posters (4)
          </button>

          <button
            type="button"
            onClick={onShareWhatsApp}
            aria-label="Share on WhatsApp"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#136B36] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0f552b] cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#B58A28]/40 bg-white text-[#183223] transition hover:border-[#136B36] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#B58A28]/20 bg-[#FAFAF5] md:hidden"
          >
            <nav className="flex flex-col px-6 py-4 space-y-2" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#183223] transition hover:bg-[#FBF4E0] hover:text-[#136B36]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPoster();
                }}
                className="mt-1 rounded-xl border border-[#B58A28]/40 bg-[#FBF4E0] px-3 py-2.5 text-left text-sm font-semibold text-[#183223] cursor-pointer"
              >
                View Official Posters
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
