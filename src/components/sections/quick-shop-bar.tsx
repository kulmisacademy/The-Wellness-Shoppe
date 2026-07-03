"use client";

import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function QuickShopBar() {
  return (
    <section className="border-b border-gray-100 bg-white py-4 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Shop
          </span>
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat.name}
              href={`#products?category=${encodeURIComponent(cat.name)}`}
              className={cn(
                "shrink-0 rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand-navy",
                "transition hover:bg-brand-blue hover:text-white"
              )}
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="#products"
            className="shrink-0 rounded-full bg-brand-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-blue"
          >
            All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
