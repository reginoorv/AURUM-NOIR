"use client";

import { motion } from "motion/react";

const mediaBrands = [
  "VOGUE INDONESIA",
  "HARPER'S BAZAAR",
  "ELLE",
  "TATLER ASIA",
  "FORBES INDONESIA",
  "KOMPAS LIFESTYLE",
];

export default function AsSeenInSection() {
  return (
    <section className="bg-obsidian border-t border-[rgba(201,165,62,0.15)] py-16 overflow-hidden">
      <div className="text-center mb-10">
        <span className="font-sans text-[9px] tracking-[0.5em] text-antique uppercase">
          AS FEATURED IN
        </span>
      </div>

      <div className="relative w-full flex overflow-hidden">
        <motion.div
           className="flex whitespace-nowrap items-center hover:pause"
           animate={{ x: ["0%", "-50%"] }}
           transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        >
          {/* Double the array for seamless looping */}
          {[...mediaBrands, ...mediaBrands].map((brand, i) => (
            <div
              key={i}
              className="inline-flex items-center px-8"
            >
              <span className="font-display text-[18px] text-antique/40 tracking-[0.2em] hover:text-antique/70 transition-colors uppercase cursor-default">
                {brand}
              </span>
              <span className="mx-8 text-gold/20">&middot;</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
