"use client";

import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  index: number;
  onView: (product: Product) => void;
}

export function ProductCard({ product, index, onView }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-glass transition-shadow hover:shadow-lift"
    >
      <button
        type="button"
        onClick={() => onView(product)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-brand-light text-left"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-brand-navy shadow-sm">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          5.0
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-brand-navy/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
          {product.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
          {product.brand}
        </p>
        <h3 className="mt-0.5 line-clamp-1 font-heading text-base font-bold text-brand-navy">
          {product.name}
        </h3>

        <div className="mt-2 flex flex-wrap gap-1">
          {product.benefits.slice(0, 2).map((benefit) => (
            <span
              key={benefit}
              className="rounded-md bg-brand-light px-2 py-0.5 text-[10px] font-medium text-brand-navy"
            >
              {benefit}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="font-heading text-lg font-extrabold text-brand-navy">
            {product.price}
          </span>
          <button
            type="button"
            onClick={() => onView(product)}
            className={cn(
              "rounded-full border border-brand-blue/20 px-3.5 py-1.5 text-xs font-semibold text-brand-blue",
              "transition hover:border-brand-blue hover:bg-brand-light"
            )}
          >
            View
          </button>
        </div>
      </div>
    </motion.article>
  );
}
