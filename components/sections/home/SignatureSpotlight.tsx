"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function SignatureSpotlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section ref={containerRef} className="w-full bg-[#111111] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
        
        {/* Left Column - Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative w-full h-[50vh] lg:h-full lg:min-h-[500px] overflow-hidden"
          data-cursor="view"
        >
          <motion.div style={{ y }} className="absolute inset-0 w-full h-[110%] -top-[5%]">
            <Image
              src="/images/signature-ring.jpg"
              alt="The Midnight Crown Ring"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.6)_100%)] z-10 pointer-events-none" />
          
          <div className="absolute top-6 right-6 lg:top-10 lg:right-10 bg-[rgba(201,165,62,0.12)] border border-[rgba(201,165,62,0.4)] text-gold font-sans text-[9px] tracking-[0.25em] uppercase px-4 py-2 z-20 backdrop-blur-sm shadow-xl">
            Signature Piece 2024
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <div className="flex flex-col justify-center p-12 lg:p-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
            }}
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase block"
            >
              FEATURED PIECE
            </motion.span>
            
            <motion.div
              variants={{
                hidden: { opacity: 0, width: 0 },
                visible: { opacity: 1, width: 40, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="h-px bg-gold mt-4 mb-8"
            />

            <motion.h2
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="font-display text-[42px] lg:text-[58px] font-light text-ivory leading-[1.1]"
            >
              The Midnight Crown Ring
            </motion.h2>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="font-sans text-[12px] tracking-[0.15em] text-antique mt-5 mb-8"
            >
              18K Black Gold &middot; Berlian IF 2.4ct &middot; Onyx Hitam
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="font-sans text-[14px] text-antique/80 leading-relaxed max-w-md"
            >
              Sebuah mahakarya yang mendefinisikan ulang kemewahan klasik. Terinspirasi dari bayangan malam yang megah, cincin ini memadukan emas hitam solid 18 karat dengan kedalaman batu onyx murni. Diakhiri dengan berlian pavé flawless yang menangkap setiap berkas cahaya sekecil apapun.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="mt-10 space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                <span className="font-sans text-[13px] text-antique/90"><strong className="text-ivory font-medium">Kadar Emas:</strong> 18 Karat (750)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                <span className="font-sans text-[13px] text-antique/90"><strong className="text-ivory font-medium">Sertifikasi:</strong> GIA Certified</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                <span className="font-sans text-[13px] text-antique/90"><strong className="text-ivory font-medium">Waktu Pengerjaan:</strong> 4–6 Minggu</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                <span className="font-sans text-[13px] text-antique/90"><strong className="text-ivory font-medium">Garansi:</strong> Seumur Hidup</span>
              </div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="mt-12"
            >
              <div className="font-display text-[32px] text-gold">Rp 85.000.000</div>
              <div className="font-sans text-[12px] text-antique mt-2">atau konsultasi bespoke untuk budget custom</div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
              }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/bespoke"
                className="bg-gold text-obsidian font-sans text-sm tracking-wider uppercase px-8 py-4 text-center hover:bg-pale-gold transition-colors duration-300"
              >
                Inquire Now
              </Link>
              <Link
                href="/collections/the-midnight-crown-ring"
                className="border border-gold text-gold font-sans text-sm tracking-wider uppercase px-8 py-4 text-center hover:bg-gold/10 transition-colors duration-300"
              >
                View Details
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
