"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data/products";
import PageTransition from "@/components/ui/PageTransition";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  return (
    <PageTransition>
      <main className="w-full bg-obsidian min-h-screen pt-24 pb-24 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Breadcrumb */}
          <div className="mb-10 flex gap-2 font-sans text-[11px] tracking-widest text-antique uppercase">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-gold transition-colors">Collections</Link>
            <span>/</span>
            <Link href={`/collections?category=${product.category}`} className="hover:text-gold transition-colors">{product.category}</Link>
            <span>/</span>
            <span className="text-gold">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            {/* Left: Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
              className="relative aspect-[4/5] bg-charcoal w-full"
              data-cursor="view"
            >
              <Image
                src={product.imageSrc}
                alt={product.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {product.isNew && (
                <div className="absolute top-6 left-6 bg-gold text-obsidian font-sans text-[10px] tracking-wider px-3 py-1.5 uppercase z-10 font-medium">
                  NEW ARRIVAL
                </div>
              )}
            </motion.div>

            {/* Right: Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
              className="flex flex-col pt-8"
            >
              <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase mb-4">
                {product.category}
              </span>
              <h1 className="font-display text-[48px] lg:text-[56px] text-ivory font-light leading-tight mb-4">
                {product.name}
              </h1>
              
              <div className="font-display text-[32px] text-pale-gold mb-8">
                {product.priceFormatted}
              </div>

              <div className="w-12 h-px bg-gold/50 mb-8" />

              <div className="font-sans text-[14px] leading-relaxed text-antique/90 mb-10">
                {product.description}
              </div>

              {/* Product Specifications */}
              <div className="flex flex-col gap-4 mb-12 border-t border-b border-gold/15 py-8">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[12px] uppercase tracking-widest text-antique">Material</span>
                  <span className="font-sans text-[14px] text-ivory text-right">{product.material}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[12px] uppercase tracking-widest text-antique">Availability</span>
                  <span className="font-sans text-[14px] text-ivory">Made to Order (4-6 Weeks)</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <Link
                  href="/bespoke"
                  className="bg-gold text-obsidian font-sans text-sm tracking-widest uppercase px-8 py-4 text-center hover:bg-pale-gold transition-colors duration-300 w-full"
                >
                  Inquire to Order
                </Link>
                <Link
                  href="https://wa.me/6285524754725" target="_blank" rel="noopener noreferrer"
                  className="border border-gold text-gold font-sans text-sm tracking-widest uppercase px-8 py-4 text-center hover:bg-gold/10 transition-colors duration-300 w-full"
                >
                  Consult via WhatsApp
                </Link>
              </div>

              {/* Guarantee text */}
              <div className="mt-8 flex items-start gap-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gold shrink-0" strokeWidth="1">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <p className="font-sans text-[12px] text-antique">
                  Setiap karya Aurum Noir dilindungi oleh garansi seumur hidup untuk pemeliharaan rutin dan inspeksi berlian, memastikan warisan Anda abadi.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
