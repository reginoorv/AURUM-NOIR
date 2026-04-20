"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/ui/PageTransition";

const articles = [
  {
    id: 1,
    title: "The Alchemy of Black Gold",
    category: "Craftsmanship",
    date: "OCTOBER 12, 2024",
    excerpt: "Mengungkap rahasia di balik paduan emas hitam signature kami, dan mengapa ia menjadi kanvas sempurna untuk berlian paling cemerlang.",
    imageSrc: "/images/ring-1.jpg",
  },
  {
    id: 2,
    title: "Symphony of the Night",
    category: "Inspiration",
    date: "SEPTEMBER 28, 2024",
    excerpt: "Bagaimana estetika kegelapan dan arsitektur gothic Eropa menginspirasi mahakarya terbaru sang Lead Designer, Serena Lim.",
    imageSrc: "/images/necklace-1.jpg",
  },
  {
    id: 3,
    title: "A Guide to Flawless Diamonds",
    category: "Education",
    date: "SEPTEMBER 10, 2024",
    excerpt: "Head Gemologist kami mengurai kompleksitas 4C dan mengapa Aurum Noir hanya memilih 1% berlian teratas di dunia.",
    imageSrc: "/images/bracelet-1.jpg",
  },
  {
    id: 4,
    title: "The Renaissance of Bespoke",
    category: "Atelier",
    date: "AUGUST 05, 2024",
    excerpt: "Masa depan kemewahan bukan terletak pada produksi massal, melainkan kembalinya seni perhiasan kustom yang sangat personal.",
    imageSrc: "/images/earring-1.jpg",
  }
];

export default function JournalPage() {
  return (
    <PageTransition>
      <main className="w-full bg-obsidian min-h-screen pt-32 pb-24">
        
        {/* Header */}
        <section className="max-w-[1200px] mx-auto px-6 text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-sans text-[11px] tracking-[0.4em] text-gold uppercase block mb-6"
          >
            EDITORIAL
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-[56px] md:text-[80px] text-ivory font-light leading-none mb-8"
          >
            The Journal
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-16 h-px bg-gold mx-auto"
          />
        </section>

        {/* Featured Article */}
        <section className="max-w-[1400px] mx-auto px-6 mb-32">
          <Link href={`#`} className="group block relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-charcoal">
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <Image
                src="/images/signature-ring.jpg"
                alt="Featured Article"
                fill
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-sans text-[10px] tracking-widest text-gold uppercase bg-black/50 px-3 py-1 backdrop-blur-sm">Exclusive</span>
                  <span className="font-sans text-[10px] tracking-widest text-antique uppercase">{articles[0].date}</span>
                </div>
                <h2 className="font-display text-[40px] md:text-[56px] text-ivory leading-tight mb-4 group-hover:text-gold transition-colors duration-500">
                  {articles[0].title}
                </h2>
                <p className="font-sans text-[15px] text-antique/90 line-clamp-2 md:line-clamp-none">
                  {articles[0].excerpt}
                </p>
              </div>
              <div className="shrink-0 hidden md:block">
                <span className="font-sans text-[12px] tracking-widest text-ivory uppercase border border-gold px-6 py-3 group-hover:bg-gold group-hover:text-obsidian transition-colors duration-300">
                  Read Article
                </span>
              </div>
            </div>
          </Link>
        </section>

        {/* Grid Articles */}
        <section className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {articles.slice(1).map((article, i) => (
              <motion.article 
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal mb-8">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Image
                      src={article.imageSrc}
                      alt={article.title}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-sans text-[10px] tracking-widest text-gold uppercase">{article.category}</span>
                  <span className="w-1 h-1 bg-antique/30 rounded-full" />
                  <span className="font-sans text-[10px] tracking-widest text-antique uppercase">{article.date}</span>
                </div>

                <h3 className="font-display text-[28px] text-ivory leading-snug mb-4 group-hover:text-gold transition-colors duration-300">
                  {article.title}
                </h3>
                
                <p className="font-sans text-[14px] text-antique leading-relaxed mb-6 flex-grow">
                  {article.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-gold/15">
                  <span className="font-sans text-[11px] tracking-[0.2em] text-ivory uppercase opacity-60 group-hover:opacity-100 group-hover:text-gold transition-all duration-300">
                    Read Story &rarr;
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
