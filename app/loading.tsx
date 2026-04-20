"use client";

import { motion } from "motion/react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#0D0D0D] flex flex-col items-center justify-center">
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center"
      >
        <span className="font-display text-[28px] tracking-[0.3em] text-gold uppercase mb-2">
          AURUM NOIR
        </span>
        <span className="font-display italic text-[12px] text-antique">
          "Where Gold Meets the Night"
        </span>
      </motion.div>
    </div>
  );
}
