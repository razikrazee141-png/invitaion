"use client";

import { motion } from "framer-motion";

export function IslamicStar({
  className = "w-5 h-5",
  stroke = "#C9A45C",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="16"
        y="16"
        width="32"
        height="32"
        stroke={stroke}
        strokeWidth="1.6"
      />
      <rect
        x="16"
        y="16"
        width="32"
        height="32"
        transform="rotate(45 32 32)"
        stroke={stroke}
        strokeWidth="1.6"
      />
      <circle cx="32" cy="32" r="6.5" stroke={stroke} strokeWidth="1.3" />
      <circle cx="32" cy="32" r="2.2" fill={stroke} />
    </svg>
  );
}

export function SectionDivider({
  label,
  kannadaLabel,
}: {
  label?: string;
  kannadaLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 text-center">
      <div className="flex w-full max-w-[240px] items-center justify-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A45C]/65" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        >
          <IslamicStar className="h-4 w-4" stroke="#C9A45C" />
        </motion.div>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A45C]/65" />
      </div>
      {label && (
        <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#16834A]">
          {label}
        </span>
      )}
      {kannadaLabel && (
        <span className="font-kannada text-sm font-semibold text-[#68756C]">
          {kannadaLabel}
        </span>
      )}
    </div>
  );
}
