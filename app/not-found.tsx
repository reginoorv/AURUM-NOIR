"use client";

import { motion } from "motion/react";
import Link from "next/link";
import PageTransition from "@/components/ui/PageTransition";

export default function NotFound() {
  return (
    <PageTransition>
      <div className="w-full min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ staggerChildren: 0.15 }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-[200px] font-thin text-gold/15 leading-none select-none mb-4"
          >
            404
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[40px] text-ivory mb-6"
          >
            Piece Not Found
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans text-[14px] text-antique leading-relaxed max-w-sm mb-8"
          >
            "Perhiasan yang Anda cari tidak ada di sini. Mungkin sudah terjual, atau belum kami ciptakan."
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-10 h-px bg-gold mb-10" 
          />

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
          >
            <Link
              href="/collections"
              className="border border-gold text-gold font-sans text-sm tracking-widest uppercase px-8 py-3.5 hover:bg-gold hover:text-obsidian transition-colors block"
            >
              Return to Collection &rarr;
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </PageTransition>
  );
}
