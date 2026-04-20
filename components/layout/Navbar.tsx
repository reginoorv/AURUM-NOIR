"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  const collectionsLinks = [
    { name: "Rings", href: "/collections?category=Rings" },
    { name: "Necklaces", href: "/collections?category=Necklaces" },
    { name: "Bracelets", href: "/collections?category=Bracelets" },
    { name: "Earrings", href: "/collections?category=Earrings" },
    { name: "Custom Order", href: "/bespoke" },
  ];

  const mainLinks = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "Bespoke", href: "/bespoke" },
    { name: "The House", href: "/the-house" },
    { name: "Journal", href: "/journal" },
  ];

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 w-full"
        animate={{
          backgroundColor: scrolled ? "rgba(13, 13, 13, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-24 flex items-center justify-between">
          <Link
            href="/"
            className="font-display tracking-[0.25em] text-gold text-[18px] uppercase z-[60]"
          >
            AURUM NOIR
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {mainLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.name === "Collections" && setDropdownOpen(true)}
                onMouseLeave={() => link.name === "Collections" && setDropdownOpen(false)}
              >
                <Link
                  href={link.href}
                  className={`font-sans text-sm tracking-widest uppercase font-light transition-colors duration-300 ${
                    pathname === link.href || (link.name === "Home" && pathname === "/")
                      ? "text-gold"
                      : "text-ivory/70 hover:text-gold"
                  }`}
                >
                  {link.name}
                </Link>

                {/* Active Indicator */}
                {(pathname === link.href || (link.name === "Home" && pathname === "/")) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full"
                  />
                )}

                {/* Dropdown for Collections */}
                {link.name === "Collections" && (
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-[#1A1A1A] border border-gold/30 shadow-xl overflow-hidden flex flex-col py-2"
                      >
                        {collectionsLinks.map((cl) => (
                          <Link
                            key={cl.name}
                            href={cl.href}
                            className="px-6 py-3 font-sans text-xs tracking-widest uppercase font-light text-ivory/70 hover:text-gold hover:bg-white/5 transition-colors"
                          >
                            {cl.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="/bespoke"
              className="border border-gold text-gold font-sans text-xs tracking-widest uppercase px-5 py-2 hover:bg-gold hover:text-obsidian transition-colors duration-300"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-[60] text-gold w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <motion.span
              animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }}
              className="w-full h-0.5 bg-current block transition-all"
            />
            <motion.span
              animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
              className="w-full h-0.5 bg-current block transition-all"
            />
            <motion.span
              animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }}
              className="w-full h-0.5 bg-current block transition-all"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="fixed inset-0 z-50 bg-[#0D0D0D] flex flex-col items-center justify-center p-6"
          >
            <div className="flex flex-col items-center gap-8 w-full">
              {mainLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-display text-4xl tracking-widest uppercase ${
                    pathname === link.href || (link.name === "Home" && pathname === "/")
                      ? "text-gold"
                      : "text-ivory hover:text-gold"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/bespoke"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 border border-gold text-gold font-sans text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold hover:text-obsidian transition-colors duration-300 w-full text-center max-w-sm"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
