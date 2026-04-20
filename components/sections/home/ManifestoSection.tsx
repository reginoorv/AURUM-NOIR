"use client";

import { motion } from "motion/react";

export default function ManifestoSection() {
  const quote = "Kami tidak membuat perhiasan. Kami menciptakan warisan. Setiap potong emas, setiap kilau berlian adalah cerita yang menunggu untuk diceritakan — oleh mereka yang berani memakai kegelapan sebagai mahkota.";
  const words = quote.split(" ");

  const highlightedWords = ["warisan.", "kegelapan", "mahkota."];

  return (
    <section className="bg-obsidian py-32 px-6">
      <div className="max-w-[900px] mx-auto flex flex-col md:flex-row gap-12 md:gap-0">
        
        {/* Left Column */}
        <div className="w-full md:w-[20%] flex flex-col items-center md:items-start pt-4 relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="w-px h-20 bg-gold origin-top hidden md:block mb-8"
          />
          <div className="h-[200px] hidden md:flex items-center justify-center relative w-full mb-8">
             <span className="absolute whitespace-nowrap transform -rotate-90 origin-center font-sans text-[10px] tracking-[0.3em] text-antique uppercase">
              OUR PHILOSOPHY
            </span>
          </div>
         
          <span className="font-display text-[13px] text-antique text-center w-full md:text-left">
            EST. 2024
          </span>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-[80%] flex flex-col justify-center">
          <motion.h3 
            className="font-display text-[26px] md:text-[34px] font-light text-ivory leading-[1.7]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: { transition: { staggerChildren: 0.04 } }
            }}
          >
            {words.map((word, index) => {
              const isHighlighted = highlightedWords.includes(word);
              return (
                <motion.span
                  key={index}
                  className={`inline-block mr-[0.25em] ${isHighlighted ? 'text-gold' : ''}`}
                  variants={{
                    hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5 } }
                  }}
                >
                  {word}
                </motion.span>
              );
            })}
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-12 flex flex-col gap-4"
          >
            <div className="w-10 h-px bg-gold/50" />
            <span className="font-sans italic text-[12px] text-antique">
              — Aurum Noir Atelier, Jakarta
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
