"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import PageTransition from "@/components/ui/PageTransition";

export default function TheHousePage() {
  const heroRef = useRef<HTMLElement>(null);
  const rowARef = useRef<HTMLDivElement>(null);
  const rowBRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"]});
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);

  const { scrollYProgress: rowAScroll } = useScroll({ target: rowARef, offset: ["start end", "end start"]});
  const rowAY = useTransform(rowAScroll, [0, 1], ["-15%", "15%"]);

  const { scrollYProgress: rowBScroll } = useScroll({ target: rowBRef, offset: ["start end", "end start"]});
  const rowBY = useTransform(rowBScroll, [0, 1], ["-15%", "15%"]);

  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const targetCounts = [500, 12, 100, 50];

  useEffect(() => {
    const intervals = targetCounts.map((target, idx) => {
      const increment = target / 50; // 50 steps
      return setInterval(() => {
        setCounts(prev => {
          const newCounts = [...prev];
          if (newCounts[idx] < target) {
            newCounts[idx] += Math.ceil(increment);
          } else {
            newCounts[idx] = target;
          }
          return newCounts;
        });
      }, 40);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  const timeline = [
    { year: "2012", title: "The Foundation", desc: "Aurum Noir didirikan di sebuah studio kecil di Jakarta Selatan." },
    { year: "2015", title: "First Paris Exhibition", desc: "Koleksi 'Nocturne' kami dipamerkan memukau audiens internasional." },
    { year: "2018", title: "Master Craft Workshop", desc: "Memperluas atelier kami untuk mengakomodasi 20+ artisan master." },
    { year: "2020", title: "The Black Gold Formula", desc: "Penyempurnaan alloy emas hitam 18K signature kami." },
    { year: "2022", title: "Global Flagship", desc: "Pembukaan butik flagship internasional pertama di Singapura." },
    { year: "2024", title: "A New Era", desc: "Meluncurkan platform digital eksklusif untuk pengalaman bespoke." }
  ];

  const team = [
    { name: "Adrianus Dharma", role: "MASTER JEWELER", spec: "Bespoke & Stone Setting" },
    { name: "Serena Lim", role: "LEAD DESIGNER", spec: "Avant-Garde Collections" },
    { name: "Kusuma Wardani", role: "HEAD GEMOLOGIST", spec: "GIA Certified Expert" },
  ];

  return (
    <PageTransition>
      <main className="w-full bg-obsidian pt-24">
        
        {/* SECTION 1 - Hero */}
        <section ref={heroRef} className="relative h-[60vh] flex items-end justify-center pb-20 overflow-hidden">
          <motion.div style={{ y: heroY }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
             <Image
              src="/images/atelier-hero.jpg"
              alt="Aurum Noir Atelier"
              fill
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-black/65 z-0" />
          <div className="relative z-10 text-center flex flex-col items-center">
            <span className="font-sans text-[11px] tracking-[0.4em] text-gold uppercase mb-6">
              THE HOUSE OF
            </span>
            <h1 className="font-display text-[64px] md:text-[80px] text-ivory font-light">
              Aurum Noir
            </h1>
          </div>
        </section>

        {/* SECTION 2 - Brand Story */}
        <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden">
          {/* Row A */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col"
            >
              <h2 className="font-display text-[42px] text-ivory mb-6">Lahir dari Kegelapan</h2>
              <div className="w-10 h-px bg-gold mb-8" />
              <div className="font-sans text-[14px] text-antique/80 leading-relaxed space-y-6">
                <p>
                  Aurum Noir bukan sekadar merk; ini adalah filosofi. Didirikan atas keyakinan bahwa keindahan sejati seringkali ditemukan dalam bayangan, kami mencampur daya pikat misterius dari malam dengan kemegahan abadi dari emas.
                </p>
                <p>
                  Setiap karya adalah simfoni kontras. Emas hitam pekat kami yang menjadi signature, dipasangkan dengan berlian paling cemerlang, menciptakan ketegangan visual yang memikat dan tak terlupakan. 
                </p>
                <p>
                  Di atelier kami, teknik pengerjaan tradisional Eropa berpadu dengan kepekaan desain avant-garde. Hasilnya adalah perhiasan yang terasa kuno sekaligus futuristik—dirancang untuk individu yang berani menantang konvensi namun tetap menghargai kemewahan mutlak.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              ref={rowARef}
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/5] bg-charcoal overflow-hidden"
            >
               <motion.div style={{ y: rowAY }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
                 <Image
                    src="/images/atelier-1.jpg"
                    alt="Crafting process"
                    fill
                    className="object-cover"
                 />
               </motion.div>
            </motion.div>
          </div>

          {/* Row B */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <motion.div
              ref={rowBRef}
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square md:aspect-[4/5] bg-charcoal overflow-hidden order-2 md:order-1"
            >
               <motion.div style={{ y: rowBY }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
                 <Image
                    src="/images/detail-jewelry.jpg"
                    alt="Jewelry Details"
                    fill
                    className="object-cover"
                 />
               </motion.div>
            </motion.div>

            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col order-1 md:order-2"
            >
              <h2 className="font-display text-[42px] text-ivory mb-6">Filosofi Kami</h2>
              <div className="w-10 h-px bg-gold mb-12" />
              
              <div className="flex flex-col gap-6">
                {[
                  { t: "Eksklusivitas", d: "Setiap karya dibuat terbatas, tidak ada dua yang sama." },
                  { t: "Keahlian", d: "Lebih dari 12 tahun pengalaman pengrajin tangan terbaik." },
                  { t: "Keabadian", d: "Kami merancang untuk diwariskan, bukan sekadar dipakai." }
                ].map((item, i) => (
                  <div key={i} className="border border-gold/20 bg-charcoal p-6 hover:border-gold/50 transition-colors">
                    <h3 className="font-display text-[24px] text-gold mb-2">{item.t}</h3>
                    <p className="font-sans text-[14px] text-antique">{item.d}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3 - Stats */}
        <section className="bg-[#111111] py-24 px-6 border-y border-gold/15">
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: `${counts[0]}+`, lbl: "Karya Selesai" },
              { val: counts[1], lbl: "Tahun Pengalaman" },
              { val: `${counts[2]}%`, lbl: "Handcrafted" },
              { val: `${counts[3]}+`, lbl: "Pelanggan International" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                 <div className="font-display text-[52px] md:text-[72px] text-gold font-light mb-4">{stat.val}</div>
                 <div className="font-sans text-[11px] tracking-[0.25em] text-antique uppercase">{stat.lbl}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4 - Timeline */}
        <section className="py-32 px-6 max-w-[1000px] mx-auto relative">
          <div className="text-center mb-24">
             <h2 className="font-display text-[40px] md:text-[52px] text-ivory">Legacy Timeline</h2>
             <div className="w-12 h-px bg-gold mx-auto mt-6" />
          </div>

          <div className="relative border-l md:border-l-0 md:border-t-0 md:absolute md:left-1/2 md:w-px md:h-[70%] bg-gold/30 ml-4 md:ml-0" />
          
          <div className="flex flex-col gap-16 relative z-10 px-8 md:px-0">
            {timeline.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col md:flex-row w-full ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} relative`}
              >
                {/* Dot */}
                <div className="absolute left-[-2.35rem] md:left-1/2 md:-translate-x-1/2 top-4 w-3 h-3 rounded-full bg-gold shadow-[0_0_10px_rgba(201,165,62,0.8)]" />
                
                <div className={`md:w-[45%] flex flex-col ${idx % 2 === 0 ? 'md:text-right md:items-end' : 'md:text-left md:items-start'} bg-charcoal/50 p-8 border border-gold/10`}>
                  <div className="font-display text-[32px] text-gold leading-none mb-4">{item.year}</div>
                  <h3 className="font-display text-[24px] text-ivory mb-2">{item.title}</h3>
                  <p className="font-sans text-[13px] text-antique">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 5 - Team */}
        <section className="py-24 px-6 bg-[#111]">
          <div className="max-w-[1200px] mx-auto">
             <div className="text-center mb-16">
               <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase block mb-4">THE ARTISANS</span>
               <h2 className="font-display text-[40px] md:text-[52px] text-ivory">Masters of Their Craft</h2>
               <div className="w-12 h-px bg-gold mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((person, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="bg-obsidian border border-gold/10 hover:border-gold/50 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-square w-full grayscale hover:grayscale-0 transition-all duration-700">
                    <Image
                      src={`/images/detail-jewelry.jpg`}
                      alt={person.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 text-center flex flex-col">
                    <h3 className="font-display text-[22px] text-ivory mb-3">{person.name}</h3>
                    <div className="font-sans text-[11px] tracking-wider text-gold mb-2">{person.role}</div>
                    <div className="font-sans text-[13px] text-antique">{person.spec}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </PageTransition>
  );
}
