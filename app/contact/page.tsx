"use client";

import { motion } from "motion/react";
import PageTransition from "@/components/ui/PageTransition";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="w-full bg-obsidian pt-24 min-h-screen">
        <section className="max-w-[1400px] mx-auto px-8 py-24 grid grid-cols-1 lg:grid-cols-[45%_55%] gap-20">
          
          {/* Kolom Kiri: Info */}
          <div className="flex flex-col">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase mb-6 block">
              VISIT US
            </span>
            <h1 className="font-display text-[48px] text-ivory font-light mb-6">
              Our Atelier
            </h1>
            <div className="w-10 h-px bg-gold mb-10" />

            <div className="flex flex-col gap-6 mb-12">
              <div className="flex gap-4">
                <span className="text-xl">📍</span>
                <span className="font-sans text-[15px] text-antique leading-relaxed">
                  <strong className="text-ivory font-medium block mb-1">Alamat</strong>
                  Jl. Senopati No. 88, Kebayoran Baru, <br/> Jakarta Selatan 12190
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-xl">🕐</span>
                <span className="font-sans text-[15px] text-antique">
                  <strong className="text-ivory font-medium block mb-1">Hours</strong>
                  Senin–Sabtu, 10:00–19:00 WIB
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-xl">✉️</span>
                <span className="font-sans text-[15px] text-antique">
                  <strong className="text-ivory font-medium block mb-1">Email</strong>
                  hello@aurumnoir.id
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-xl">📞</span>
                <span className="font-sans text-[15px] text-antique">
                  <strong className="text-ivory font-medium block mb-1">Phone / WhatsApp</strong>
                  +62 855-2475-4725
                </span>
              </div>
            </div>

            <a 
              href="https://wa.me/6285524754725" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 w-max rounded-sm hover:opacity-90 transition-opacity mb-12"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat via WhatsApp
            </a>

            <div className="w-full h-48 bg-charcoal border border-gold/20 flex flex-col items-center justify-center mb-10">
               <span className="font-sans text-sm text-antique">Google Maps Embed</span>
            </div>

            <div className="flex gap-6 items-center">
              <span className="font-sans text-xs uppercase tracking-widest text-gold mr-4">Socials</span>
              {["Instagram", "Pinterest", "TikTok"].map(s => (
                <a key={s} href="#" className="font-sans text-sm text-antique hover:text-gold transition-colors">{s}</a>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Form */}
          <div className="flex flex-col">
             <div className="bg-[#111] p-10 lg:p-14 border border-gold/15">
                <h2 className="font-display text-[32px] text-ivory mb-8">Send an Inquiry</h2>
                <ContactForm />
             </div>
          </div>
        </section>

        {/* Bawah: Quick Connect */}
        <section className="border-t border-gold/15 pt-20 pb-20 px-8 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.a
              href="https://wa.me/6285524754725"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="border border-gold/20 bg-charcoal p-10 text-center hover:border-gold hover:bg-dark-bronze transition-colors flex flex-col items-center cursor-pointer"
            >
              <span className="text-[32px] text-gold mb-6">💬</span>
              <span className="font-sans text-[11px] tracking-widest uppercase text-gold mb-3">WhatsApp</span>
              <span className="font-display text-[20px] text-ivory">+62 855-2475-4725</span>
            </motion.a>
            <motion.a
              href="mailto:hello@aurumnoir.id"
              whileHover={{ scale: 1.02 }}
              className="border border-gold/20 bg-charcoal p-10 text-center hover:border-gold hover:bg-dark-bronze transition-colors flex flex-col items-center cursor-pointer"
            >
              <span className="text-[32px] text-gold mb-6">✉️</span>
              <span className="font-sans text-[11px] tracking-widest uppercase text-gold mb-3">Email</span>
              <span className="font-display text-[20px] text-ivory">hello@aurumnoir.id</span>
            </motion.a>
            <motion.a
              href="tel:+6285524754725"
              whileHover={{ scale: 1.02 }}
              className="border border-gold/20 bg-charcoal p-10 text-center hover:border-gold hover:bg-dark-bronze transition-colors flex flex-col items-center cursor-pointer"
            >
              <span className="text-[32px] text-gold mb-6">📞</span>
              <span className="font-sans text-[11px] tracking-widest uppercase text-gold mb-3">Telepon</span>
              <span className="font-display text-[20px] text-ivory">+62 855-2475-4725</span>
            </motion.a>
          </div>
        </section>

      </main>
    </PageTransition>
  );
}
