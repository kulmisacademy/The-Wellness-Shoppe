"use client";

import { whyChooseUs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  DollarSign,
  Globe,
  Headphones,
  MessageCircle,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

const icons = [
  ShieldCheck,
  Globe,
  Headphones,
  DollarSign,
  Star,
  BadgeCheck,
  MessageCircle,
  Users,
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Wellness Shoppe Difference"
          subtitle="We're committed to delivering authentic products, expert guidance, and exceptional service to every customer."
          light
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/20">
                  <Icon className="h-6 w-6 text-brand-sky" />
                </div>
                <h3 className="font-heading font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
