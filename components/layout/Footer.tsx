"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Footer() {
  const columnVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <footer className="bg-[#0D0D0D] border-t border-[rgba(201,165,62,0.25)] pt-20 pb-8 px-6 lg:px-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20"
      >
        {/* Kolom 1 - Brand */}
        <motion.div variants={columnVariants} className="flex flex-col">
          <div className="font-display text-gold tracking-[0.3em] text-2xl uppercase mb-2">
            AURUM NOIR
          </div>
          <div className="font-display italic text-antique text-[14px] mb-6">
            "Where Gold Meets the Night"
          </div>
          <p className="font-sans text-sm text-antique/80 leading-relaxed mb-8 max-w-sm">
            Perhiasan eksklusif yang diciptakan untuk jiwa yang berani. Setiap
            karya adalah cerita yang diwujudkan dalam logam mulia.
          </p>
          <div className="flex gap-4">
            <Link
              href="#"
              className="text-antique hover:text-gold transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.88z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="text-antique hover:text-gold transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.105 0 7.339 2.924 7.339 6.845 0 4.093-2.58 7.394-6.166 7.394-1.204 0-2.336-.628-2.723-1.361l-.744 2.827c-.269 1.029-1.002 2.316-1.492 3.104 1.15.352 2.373.541 3.642.541 6.621 0 11.988-5.368 11.988-11.987C24.035 5.367 18.639 0 12.017 0z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="text-antique hover:text-gold transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Link>
          </div>
        </motion.div>

        {/* Kolom 2 - Collections */}
        <motion.div variants={columnVariants} className="flex flex-col">
          <h4 className="font-sans text-[10px] tracking-[0.3em] uppercase text-antique mb-6">
            COLLECTIONS
          </h4>
          <ul className="flex flex-col gap-3">
            {["Rings", "Necklaces", "Bracelets", "Earrings", "Custom Order"].map((item) => (
              <li key={item}>
                <Link
                  href={item === "Custom Order" ? "/bespoke" : `/collections?category=${item}`}
                  className="font-sans text-sm text-antique/70 hover:text-gold transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Kolom 3 - The House */}
        <motion.div variants={columnVariants} className="flex flex-col">
          <h4 className="font-sans text-[10px] tracking-[0.3em] uppercase text-antique mb-6">
            THE HOUSE
          </h4>
          <ul className="flex flex-col gap-3">
            {["Our Story", "Craftsmanship", "Certifications", "Journal"].map((item) => (
              <li key={item}>
                <Link
                  href={item === "Journal" ? "/journal" : "/the-house"}
                  className="font-sans text-sm text-antique/70 hover:text-gold transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Kolom 4 - Atelier */}
        <motion.div variants={columnVariants} className="flex flex-col">
          <h4 className="font-sans text-[10px] tracking-[0.3em] uppercase text-antique mb-6">
            VISIT US
          </h4>
          <p className="font-sans text-sm text-antique/80 leading-relaxed mb-4">
            Jl. Senopati No. 88, Kebayoran Baru, <br />
            Jakarta Selatan 12190
          </p>
          <p className="font-sans text-sm text-antique/80 mb-4">
            Senin–Sabtu 10:00–19:00
          </p>
          <div className="font-sans text-sm text-antique/80 mb-6 flex flex-col gap-1">
            <a href="mailto:hello@aurumnoir.id" className="hover:text-gold">
              hello@aurumnoir.id
            </a>
            <a href="tel:+6285524754725" className="hover:text-gold">
              +62 855-2475-4725
            </a>
          </div>
          <Link
            href="/contact"
            className="inline-flex max-w-fit items-center justify-center font-sans text-xs tracking-widest uppercase border border-gold text-gold px-6 py-2.5 hover:bg-gold hover:text-obsidian transition-colors"
          >
            Book a Visit
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="border-t border-antique/20 pt-8 flex flex-col items-center justify-center gap-4">
        <p className="font-sans text-xs text-antique text-center">
          Copyright &copy; {new Date().getFullYear()} Aurum Noir. All rights reserved.
        </p>
        <div className="flex gap-6 font-sans text-xs text-antique">
          <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gold">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
