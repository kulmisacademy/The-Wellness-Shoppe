"use client";

import { trustIndicators } from "@/lib/data";
import { motion } from "framer-motion";

export function TrustedBy() {
  return (
    <section className="border-y border-gray-100 bg-gradient-soft py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
        {trustIndicators.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <p className="font-heading text-2xl font-extrabold text-brand-navy sm:text-3xl">
              {item.value}
            </p>
            <p className="mt-1 text-xs font-medium text-gray-600 sm:text-sm">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
