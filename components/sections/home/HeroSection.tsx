"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 150]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/collections-hero.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4"
      >
        <motion.span
          variants={itemVariants}
          className="font-sans text-[11px] tracking-[0.4em] text-antique uppercase mb-6"
        >
          THE HOUSE OF
        </motion.span>

        <motion.h1
          variants={itemVariants}
          className="font-display text-[52px] md:text-[100px] font-light text-ivory tracking-[0.2em] leading-none mb-4"
        >
          AURUM NOIR
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-display italic text-[26px] text-pale-gold mb-8"
        >
          "Where Gold Meets the Night"
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="w-16 h-px bg-gold mx-auto mb-8"
        />

        <motion.p
          variants={itemVariants}
          className="font-sans text-[14px] text-antique max-w-md mx-auto leading-relaxed mb-12"
        >
          Perhiasan eksklusif yang diciptakan untuk jiwa yang berani. Setiap karya adalah percakapan antara kegelapan dan cahaya.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 sm:gap-4 justify-center items-center">
          <Link
            href="/collections"
            className="border border-gold text-gold font-sans text-sm tracking-widest uppercase px-8 py-3.5 hover:bg-gold hover:text-obsidian transition-colors duration-400"
          >
            Explore Collections &rarr;
          </Link>
          <Link
            href="/bespoke"
            className="text-ivory/70 font-sans text-sm underline underline-offset-4 hover:text-gold transition-colors duration-400"
          >
            Our Bespoke Service &rarr;
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 2, duration: 1 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] text-antique uppercase">SCROLL</span>
        <motion.div
          className="w-px h-12 bg-gold/50 origin-top"
          animate={{ scaleY: [0, 1, 0], translateY: [0, 0, 12] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
