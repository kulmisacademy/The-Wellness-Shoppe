"use client";

import { featuredProducts } from "@/lib/data";
import type { Product } from "@/lib/data";
import { ProductCard } from "@/components/products/product-card";
import { ProductModal } from "@/components/products/product-modal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const productCategories = [
  "All",
  ...Array.from(new Set(featuredProducts.map((p) => p.category))),
];

export function FeaturedProducts() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const applyHashFilter = () => {
      const hash = window.location.hash;
      const query = hash.includes("?") ? hash.split("?")[1] : "";
      const category = new URLSearchParams(query).get("category");
      if (category && productCategories.includes(category)) {
        setActiveCategory(category);
      }
    };

    applyHashFilter();
    window.addEventListener("hashchange", applyHashFilter);
    return () => window.removeEventListener("hashchange", applyHashFilter);
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return featuredProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <section id="products" className="section-padding-sm bg-white scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Shop Now"
          title="Find Your Supplements Fast"
          subtitle="Search or filter by category — tap any product to view details and order on WhatsApp."
        />

        <div className="mb-8 space-y-4">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search protein, creatine, mass gainer..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-navy"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {productCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  activeCategory === category
                    ? "bg-brand-navy text-white shadow-md"
                    : "bg-brand-light text-brand-navy hover:bg-brand-blue/10"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 py-16 text-center">
            <p className="font-heading text-lg font-bold text-brand-navy">
              No products found
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Try a different search or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-4 text-sm font-semibold text-brand-blue hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <p className="mb-5 text-sm text-gray-500">
              Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onView={setSelected}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <ProductModal product={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
