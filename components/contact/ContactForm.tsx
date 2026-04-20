"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
       <div className="w-full flex flex-col items-center justify-center py-10 text-center">
        <div className="w-16 h-16 mb-6 rounded-full border border-gold flex items-center justify-center text-gold">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 className="font-display text-2xl text-ivory mb-2">Pesan Terkirim</h3>
        <p className="font-sans text-[14px] text-antique/80">
          Terima kasih. Kami akan merespons pesan Anda dalam waktu 1x24 jam kerja.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Nama Lengkap</label>
        <input 
          type="text" 
          required 
          className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
        />
      </div>
      <div className="flex flex-col">
        <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Email</label>
        <input 
          type="email" 
          required 
          className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
        />
      </div>
      <div className="flex flex-col">
        <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Nomor Telepon</label>
        <input 
          type="tel" 
          required 
          className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30"
        />
      </div>
      <div className="flex flex-col">
        <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Subjek</label>
        <select required className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 appearance-none">
          <option>General Inquiry</option>
          <option>Bespoke Order</option>
          <option>After Sales Service</option>
          <option>Press & Media</option>
          <option>Partnership</option>
        </select>
      </div>
      <div className="flex flex-col">
        <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Pesan</label>
        <textarea 
          required 
          rows={5}
          className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 resize-none"
        />
      </div>
      
      <motion.button
        whileTap={{ scale: 0.98 }}
        disabled={status === "loading"}
        className="w-full bg-gold text-obsidian py-4 font-sans text-sm tracking-widest uppercase mt-4 hover:bg-pale-gold transition-colors flex items-center justify-center"
      >
        {status === "loading" ? "Mengirim..." : "Send Message"}
      </motion.button>
    </form>
  )
}
