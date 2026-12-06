"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EVENT_DATA } from "@/data/event";

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PosterModal({ isOpen, onClose }: PosterModalProps) {
  const [activeId, setActiveId] = useState<string>(EVENT_DATA.assets.posters[0].id);
  const currentPoster =
    EVENT_DATA.assets.posters.find((p) => p.id === activeId) ??
    EVENT_DATA.assets.posters[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183223]/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Official Conference Posters"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#B58A28]/40 bg-[#FAFAF5] shadow-[0_24px_80px_rgba(24,50,35,0.25)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B58A28]/25 bg-[#FBF4E0] px-4 sm:px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {EVENT_DATA.assets.posters.map((poster) => (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => setActiveId(poster.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      activeId === poster.id
                        ? "bg-[#136B36] text-white"
                        : "bg-white text-[#183223] border border-[#B58A28]/30 hover:border-[#136B36]"
                    }`}
                  >
                    {poster.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close poster viewer"
                className="rounded-full border border-[#B58A28]/40 bg-white p-1.5 text-[#183223] transition hover:border-[#CE1F26] hover:text-[#CE1F26] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-5 flex items-center justify-center bg-[#FBF4E0]/40">
              <img
                src={currentPoster.src}
                alt={`Official Samastha Centenary ${currentPoster.label}`}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
