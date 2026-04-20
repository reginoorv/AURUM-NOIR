"use client";

import { useState, useMemo, useRef, useEffect, Suspense } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { products, Product } from "@/lib/data/products";
import ProductCard from "@/components/collections/ProductCard";
import PageTransition from "@/components/ui/PageTransition";

type Category = "All" | "Rings" | "Necklaces" | "Bracelets" | "Earrings";
type SortOrder = "Featured" | "Price: Low to High" | "Price: High to Low" | "Newest";

const categories: Category[] = ["All", "Rings", "Necklaces", "Bracelets", "Earrings"];

function CollectionsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");
  const initialCategory = categories.includes(initialCategoryParam as Category) ? (initialCategoryParam as Category) : "All";
  
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);

  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory);
  const [sortOrder, setSortOrder] = useState<SortOrder>("Featured");

  // Sync state with URL params
  useEffect(() => {
    const cat = searchParams.get("category") as Category;
    if (cat && categories.includes(cat)) {
      setActiveCategory(cat);
    } else if (!cat) {
      setActiveCategory("All");
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    if (cat === "All") {
      router.push("/collections", { scroll: false });
    } else {
      router.push(`/collections?category=${cat}`, { scroll: false });
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Sort
    if (sortOrder === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "Newest") {
      result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
    }
    
    return result;
  }, [activeCategory, sortOrder]);

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-64 bg-[#111] flex items-end pb-12 overflow-hidden mt-24">
        <motion.div style={{ y: heroY }} className="absolute inset-0 w-full h-[160%] -top-[30%]">
            <Image
            src="/images/collections-hero.jpg"
            alt="Collections Hero"
            fill
            className="object-cover blur-sm"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 w-full px-8 flex flex-col">
          <span className="absolute -top-10 left-8 font-sans text-[11px] text-antique tracking-widest uppercase">
            Home / Collections
          </span>
          <h1 className="font-display text-[64px] text-ivory font-light">
            Our Collections
          </h1>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <div className="sticky top-0 z-40 bg-[rgba(13,13,13,0.97)] backdrop-blur-md border-b border-[rgba(201,165,62,0.15)] py-4">
        <div className="max-w-[1400px] mx-auto px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`font-sans text-xs tracking-widest uppercase px-5 py-2 transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gold text-obsidian"
                    : "border border-gold/40 text-antique hover:border-gold hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort & Count */}
          <div className="flex items-center gap-6 lg:ml-auto">
            <span className="font-sans text-sm text-antique">
              Showing {filteredAndSortedProducts.length} pieces
            </span>
            <div className="relative">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="appearance-none bg-charcoal border border-gold/30 text-ivory text-sm px-4 py-2 pr-8 focus:outline-none focus:border-gold font-sans"
              >
                <option>Featured</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gold">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor">
                  <path d="M5 6L0 1.333L1.167 0L5 3.141L8.833 0L10 1.333L5 6Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid / Empty State */}
      <section className="max-w-[1400px] mx-auto px-8 py-12 min-h-[50vh]">
        {filteredAndSortedProducts.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center py-20 text-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold/40 mb-6">
              <path d="M6 3h12l4 6-10 13L2 9Z" />
              <path d="M11 3 8 9l4 13 4-13-3-6" />
              <path d="M2 9h20" />
            </svg>
            <h3 className="font-display text-3xl text-ivory mb-2">No pieces found</h3>
            <p className="font-sans text-sm text-antique mb-8">
              We couldn't find any pieces matching your current filters.
            </p>
            <button
              onClick={() => {
                handleCategoryChange("All");
                setSortOrder("Featured");
              }}
              className="border border-gold text-gold font-sans text-sm tracking-widest uppercase px-8 py-3 hover:bg-gold hover:text-obsidian transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export default function CollectionsPage() {
  return (
    <PageTransition>
      <main className="w-full bg-obsidian min-h-screen">
        <Suspense fallback={<div className="h-screen w-full flex items-center justify-center font-display text-2xl text-gold">Loading Collection...</div>}>
          <CollectionsContent />
        </Suspense>
      </main>
    </PageTransition>
  );
}
