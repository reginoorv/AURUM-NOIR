"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "../../ui/SectionHeading";

export interface Collection {
  id: string;
  name: string;
  category: "Rings" | "Necklaces" | "Bracelets" | "Earrings";
  description: string;
  price: string;
  imageSrc: string;
  slug: string;
  isNew?: boolean;
}

const featuredPieces: Collection[] = [
  {
    id: "1",
    name: "Noir Soleil Ring",
    category: "Rings",
    description: "Cincin emas hitam 18K dengan berlian pavé 0.8ct",
    price: "Rp 28.500.000",
    imageSrc: "/images/ring-1.jpg",
    slug: "noir-soleil-ring",
  },
  {
    id: "2",
    name: "Crescent Necklace",
    category: "Necklaces",
    description: "Kalung bulan sabit emas putih dengan berlian baguette",
    price: "Rp 45.000.000",
    imageSrc: "/images/necklace-1.jpg",
    slug: "crescent-necklace",
  },
  {
    id: "3",
    name: "Eclipse Bracelet",
    category: "Bracelets",
    description: "Gelang emas 18K dengan batu onyx hitam premium",
    price: "Rp 32.000.000",
    imageSrc: "/images/bracelet-1.jpg",
    slug: "eclipse-bracelet",
  },
  {
    id: "4",
    name: "Lumière Earrings",
    category: "Earrings",
    description: "Anting drop berlian oval cut 1.2ct total",
    price: "Rp 56.000.000",
    imageSrc: "/images/earring-1.jpg",
    slug: "lumiere-earrings",
    isNew: true,
  },
  {
    id: "5",
    name: "Obsidian Band",
    category: "Rings",
    description: "Wedding band emas hitam minimalis, finishing matte",
    price: "Rp 18.000.000",
    imageSrc: "/images/ring-2.jpg",
    slug: "obsidian-band",
  },
  {
    id: "6",
    name: "Velour Pendant",
    category: "Necklaces",
    description: "Liontin berlian pear shape 0.6ct di rantai emas 45cm",
    price: "Rp 38.000.000",
    imageSrc: "/images/necklace-2.jpg",
    slug: "velour-pendant",
    isNew: true,
  },
];

export default function FeaturedCollections() {
  const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="bg-obsidian py-32 px-6">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading
          label="OUR COLLECTIONS"
          title="Featured Pieces"
          subtitle="Crafted for those who find beauty in darkness"
          align="center"
        />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
        >
          {featuredPieces.map((piece) => (
            <Link key={piece.id} href={`/collections/${piece.slug}`} className="block">
              <motion.div
                variants={cardVariants}
                whileHover="hover"
                initial="initial"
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
                    src={piece.imageSrc}
                    alt={piece.name}
                    fill
                    className="object-cover"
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

                {piece.isNew && (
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
                    {piece.category}
                  </span>
                  <h4 className="font-display text-[22px] text-ivory tracking-wide mb-1">
                    {piece.name}
                  </h4>
                  <span className="font-sans text-[13px] text-pale-gold mb-4">
                    {piece.price}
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
          ))}
        </motion.div>

        <div className="text-center mt-16">
          <Link
            href="/collections"
            className="font-sans text-gold text-sm tracking-wider uppercase border-b border-gold/50 pb-1 hover:border-gold transition-colors duration-300"
          >
            View All Collections &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
