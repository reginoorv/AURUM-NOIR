"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Link href={`/collections/${product.slug}`} className="block h-full">
      <motion.div
        layout
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        whileHover="hover"
        className="group relative aspect-[4/5] bg-charcoal overflow-hidden cursor-pointer"
        data-cursor="view"
      >
        <motion.div
          variants={{
            initial: { scale: 1 },
            hover: { scale: 1.06, transition: { duration: 0.8, ease: "easeOut" } },
          }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={product.imageSrc}
            alt={product.name}
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        <motion.div
          variants={{
            initial: { background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent, transparent)" },
            hover: { background: "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2), transparent)" },
          }}
          className="absolute inset-0 transition-colors duration-500"
        />

        {product.isNew && (
          <div className="absolute top-4 left-4 bg-gold text-obsidian font-sans text-[9px] tracking-wider px-2 py-1 uppercase z-10">
            NEW
          </div>
        )}

        <motion.div
          variants={{
            initial: { y: 20 },
            hover: { y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute bottom-0 left-0 w-full p-5 lg:p-6 flex flex-col z-10"
        >
          <span className="font-sans text-[9px] tracking-[0.3em] text-gold uppercase mb-2">
            {product.category}
          </span>
          <h4 className="font-display text-[22px] text-ivory tracking-wide mb-1">
            {product.name}
          </h4>
          <span className="font-sans text-[13px] text-pale-gold mb-4">
            {product.priceFormatted}
          </span>
          
          <motion.div
            variants={{
              initial: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            className="inline-block"
          >
            <span className="font-sans text-xs text-gold border-b border-gold pb-0.5 tracking-wider uppercase">
              View Piece &rarr;
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </Link>
  );
}
