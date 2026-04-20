"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function AppointmentForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full h-full flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-20 h-20 mb-8 rounded-full border border-gold flex items-center justify-center text-gold">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 className="font-display text-4xl text-ivory mb-4">Terima Kasih</h3>
        <p className="font-sans text-[14px] text-antique/80 leading-relaxed max-w-md">
          Permintaan konsultasi bespoke Anda telah kami terima. Tim atelier kami akan segera menghubungi Anda untuk menjadwalkan pertemuan.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Nama Lengkap</label>
          <input 
            type="text" 
            required 
            placeholder="John Doe"
            className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 placeholder:text-antique/40"
          />
        </div>
        <div className="flex flex-col">
          <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Email</label>
          <input 
            type="email" 
            required 
            placeholder="john@example.com"
            className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 placeholder:text-antique/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">WhatsApp</label>
          <input 
            type="tel" 
            required 
            placeholder="+62 855-2475-4725"
            className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 placeholder:text-antique/40"
          />
        </div>
        <div className="flex flex-col">
          <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Tanggal Konsultasi</label>
          <input 
            type="date" 
            required 
            className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 placeholder:text-antique/40 [color-scheme:dark]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Jenis Perhiasan</label>
          <select required className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 appearance-none">
            <option value="" disabled selected className="text-antique/40">Pilih jenis perhiasan</option>
            <option>Cincin</option>
            <option>Kalung</option>
            <option>Gelang</option>
            <option>Anting</option>
            <option>Set Lengkap</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Budget Range</label>
          <select required className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 appearance-none">
            <option value="" disabled selected className="text-antique/40">Pilih range budget</option>
            <option>Rp 10–25jt</option>
            <option>Rp 25–50jt</option>
            <option>Rp 50–100jt</option>
            <option>Rp 100jt+</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col">
        <label className="font-sans text-[11px] tracking-[0.2em] text-antique uppercase mb-2">Ceritakan Impian Anda</label>
        <textarea 
          required 
          rows={4}
          placeholder="Jelaskan secara singkat visi, inspirasi, atau gaya perhiasan yang Anda bayangkan..."
          className="w-full bg-[#1A1A1A] border border-[rgba(201,165,62,0.3)] text-ivory p-4 font-sans focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 placeholder:text-antique/40 resize-none"
        />
      </div>

      {status === "error" && (
        <span className="text-red-500 font-sans text-sm">Terjadi kesalahan. Silakan coba lagi.</span>
      )}

      <motion.button
        whileTap={{ scale: 0.98 }}
        disabled={status === "loading"}
        className="w-full bg-gold text-obsidian py-4 font-sans text-sm tracking-widest uppercase mt-4 hover:bg-pale-gold transition-colors flex items-center justify-center"
      >
        {status === "loading" ? (
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="w-5 h-5 border-2 border-obsidian border-t-transparent rounded-full"
          />
        ) : "Send My Request"}
      </motion.button>
    </form>
  );
}
