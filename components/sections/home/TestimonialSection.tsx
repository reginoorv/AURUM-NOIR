"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Mengenakan koleksi dari Aurum Noir rasanya seperti memakai karya seni. Detail pengerjaannya sangat presisi, dan nuansa gelap memberikan karakter kuat yang tidak saya temukan pada brand perhiasan mewah lainnya.",
    author: "ELARA WIBISONO",
    title: "SENIOR ARCHITECT",
    location: "JAKARTA SELATAN",
  },
  {
    id: 2,
    quote: "Pengalaman bespoke yang ditawarkan luar biasa. Mereka tidak hanya membuatkan cincin, tapi mereka memformulasikan identitas saya ke dalam emas dan onyx hitam murni. Benar-benar tiada duanya.",
    author: "ADRIAN SURYADARMA",
    title: "TECH ENTREPRENEUR",
    location: "SINGAPORE",
  },
  {
    id: 3,
    quote: "Perhiasan dari Aurum Noir telah menjadi ciri khas penampilan saya setiap menghadiri acara gala. Keanggunan yang tidak mencolok namun sangat mendominasi ruangan. Sangat direkomendasikan.",
    author: "VICTORIA TANDJUNG",
    title: "FASHION EDITOR",
    location: "PARIS",
  },
  {
    id: 4,
    quote: "Kemewahan sejati ada pada eksklusivitas. Saya sangat menghargai dedikasi para pengrajin di Aurum Noir yang memperhatikan setiap sentuhan mikroskopis dari cincin pernikahan kami.",
    author: "JONATHAN SALIM",
    title: "INVESTMENT BANKER",
    location: "JAKARTA PUSAT",
  },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isHovered]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="bg-obsidian py-28 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl mx-auto px-6"
      >
        <div className="text-center mb-16">
          <h2 className="font-display text-[48px] text-ivory font-light">What Our Clients Say</h2>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="hidden md:flex absolute top-1/2 -left-12 -translate-y-1/2 w-11 h-11 items-center justify-center border border-gold/30 rounded-full text-gold hover:border-gold hover:bg-gold/10 transition-colors z-10"
            aria-label="Previous Testimonial"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="hidden md:flex absolute top-1/2 -right-12 -translate-y-1/2 w-11 h-11 items-center justify-center border border-gold/30 rounded-full text-gold hover:border-gold hover:bg-gold/10 transition-colors z-10"
            aria-label="Next Testimonial"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Carousel Content */}
          <div className="relative overflow-hidden w-full max-w-3xl mx-auto min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
                className="absolute inset-0 w-full flex flex-col items-center justify-center text-center px-4"
              >
                <div className="absolute -top-8 left-0 font-display text-[200px] text-gold/10 select-none pointer-events-none leading-none">
                  &ldquo;
                </div>
                
                <div className="text-xl text-gold mb-6 tracking-widest relative z-10">★★★★★</div>
                
                <p className="font-display italic text-[20px] md:text-[28px] text-ivory leading-[1.8] mb-8 relative z-10">
                  {testimonials[currentIndex].quote}
                </p>
                
                <div className="w-8 h-px bg-gold/50 mx-auto mb-6 relative z-10" />
                
                <div className="relative z-10">
                  <div className="font-sans text-[13px] tracking-[0.2em] text-gold uppercase">
                    {testimonials[currentIndex].author}
                  </div>
                  <div className="font-sans text-[12px] text-antique mt-1">
                    {testimonials[currentIndex].title} &middot; {testimonials[currentIndex].location}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex gap-2 justify-center mt-12 md:mt-20">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className="h-6 flex items-center justify-center group"
                aria-label={`Go to slide ${i + 1}`}
              >
                <div className="relative flex items-center justify-center">
                  <span className={`h-px transition-all duration-300 ${i === currentIndex ? 'bg-gold' : 'bg-antique/40 group-hover:bg-antique/80'}`} style={{ width: i === currentIndex ? 24 : 8 }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
