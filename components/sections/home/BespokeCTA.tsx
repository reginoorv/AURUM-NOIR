"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";

export default function BespokeCTA() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section ref={containerRef} className="relative flex items-center justify-center w-full min-h-[80vh] bg-obsidian py-24 overflow-hidden">
      {/* Background Image & Overlay */}
      <motion.div 
        className="absolute inset-0 w-full h-[130%] -top-[15%] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/craftsman-bg.jpg')", y }}
      />
      <div className="absolute inset-0 bg-black/80" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl px-6 mx-auto flex flex-col items-center text-center">
        
        {/* SVG Ornament */}
        <motion.div
          initial={{ rotate: -90, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 flex justify-center"
        >
          <svg width="120" height="20" viewBox="0 0 120 20">
            <line x1="0" y1="10" x2="45" y2="10" stroke="#C9A53E" strokeWidth="0.5" />
            <rect x="55" y="6" width="10" height="10" fill="none" stroke="#C9A53E" strokeWidth="0.5" transform="rotate(45 60 11)" />
            <line x1="75" y1="10" x2="120" y2="10" stroke="#C9A53E" strokeWidth="0.5" />
          </svg>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center"
        >
          <motion.span
            variants={itemVariants}
            className="font-sans text-[11px] tracking-[0.4em] text-gold uppercase block"
          >
            THE BESPOKE EXPERIENCE
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="font-display text-[32px] md:text-[54px] font-light text-ivory leading-[1.15] mt-6"
          >
            Setiap Jiwa Berhak atas Perhiasan yang <span className="text-gold">Unik</span> Seperti <span className="text-gold">Mereka</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-sans text-[14px] text-antique/80 leading-relaxed mt-6 max-w-2xl"
          >
            Seni sejati tak pernah diproduksi massal. Bersama pengrajin ahli kami, wujudkan mahakarya perhiasan yang menangkap intisari identitas dan kisah hidup Anda.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mt-12 mb-12"
          >
            <span className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase">01 &middot; Konsultasi</span>
            <span className="text-gold">&middot;</span>
            <span className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase">02 &middot; Desain</span>
            <span className="text-gold">&middot;</span>
            <span className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase">03 &middot; Crafting</span>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <Link href="/bespoke">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border border-gold text-gold font-display text-[20px] tracking-[0.1em] px-14 py-4.5 hover:bg-gold hover:text-obsidian transition-colors duration-400 block"
              >
                Begin Your Journey &rarr;
              </motion.button>
            </Link>

            <Link href="https://wa.me/6285524754725" target="_blank" rel="noopener noreferrer" className="mt-8 group">
              <span className="font-sans text-[12px] text-antique group-hover:text-gold transition-colors block">
                Atau hubungi kami via WhatsApp &rarr;
              </span>
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
