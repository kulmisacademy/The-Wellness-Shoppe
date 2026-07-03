"use client";

import { categories } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Apple,
  Dumbbell,
  Flame,
  Pill,
  ShoppingBag,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Dumbbell,
  TrendingUp,
  Zap,
  Flame,
  Target,
  Pill,
  ShoppingBag,
  Apple,
};

export function FeaturedCategories() {
  return (
    <section id="categories" className="section-padding-sm bg-gradient-soft">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Find Your Perfect Supplement"
          subtitle="Explore our curated collection of premium sports nutrition and wellness products."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => {
            const Icon = iconMap[category.icon] ?? Dumbbell;
            return (
              <motion.a
                key={category.name}
                href="#products"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl p-[1px]"
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-80 transition-opacity group-hover:opacity-100",
                    category.gradient
                  )}
                />
                <div className="relative flex h-full flex-col rounded-[23px] bg-white p-6 shadow-glass transition-shadow group-hover:shadow-lift">
                  <div
                    className={cn(
                      "mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                      category.gradient
                    )}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-navy">
                    {category.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                    {category.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-brand-blue opacity-0 transition-opacity group-hover:opacity-100">
                    Explore →
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
