"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Berapa lama proses pembuatan perhiasan bespoke?",
    answer: "Proses pengerjaan biasanya memakan waktu 4 hingga 8 minggu, tergantung pada kompleksitas desain, pengadaan batu permata langka, dan antrean pengrajin kami."
  },
  {
    question: "Apakah saya perlu menyediakan batu permata sendiri?",
    answer: "Tidak. Kami dapat mencari dan menyediakan berlian maupun batu permata bersertifikat (GIA, GRS) sesuai dengan spesifikasi dan budget Anda. Namun, jika Anda memiliki batu warisan, kami dapat menggunakannya untuk desain baru."
  },
  {
    question: "Bagaimana jika saya belum memiliki bayangan desain?",
    answer: "Konsultasi awal kami didesain khusus untuk menggali preferensi Anda. Tim desainer kami akan memandu Anda melalui inspirasi, moodboard, dan sketsa berulang hingga kita menemukan desain yang persis seperti yang Anda inginkan."
  },
  {
    question: "Berapa budget minimum untuk layanan bespoke?",
    answer: "Meskipun sangat bergantung pada material dan jenis batu, proyek bespoke kami biasanya dimulai dari Rp 15.000.000 untuk cincin emas sederhana hingga tak terbatas untuk kreasi haute joaillerie."
  },
  {
    question: "Apakah perhiasan bespoke mendapat garansi?",
    answer: "Tentu. Setiap karya dari Aurum Noir dilengkapi dengan sertifikat keaslian dan layanan garansi seumur hidup untuk pembersihan, poles ulang, serta perbaikan struktural (syarat dan ketentuan berlaku)."
  }
];

export default function BespokeFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      {faqs.map((faq, index) => {
        const isActive = activeIndex === index;
        
        return (
          <div key={index} className="border-b border-gold/20 pb-4">
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full py-4 flex items-center justify-between text-left group"
            >
              <h4 className="font-display text-[22px] text-ivory group-hover:text-gold transition-colors pr-8">
                {faq.question}
              </h4>
              <motion.div
                animate={{ rotate: isActive ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-gold shrink-0 text-2xl font-light"
              >
                {isActive ? "−" : "+"}
              </motion.div>
            </button>
            
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="font-sans text-[14px] text-antique/80 leading-relaxed pb-4">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
