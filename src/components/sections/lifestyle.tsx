"use client";

import { lifestylePillars } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { Dumbbell, Heart, Moon, Salad, type LucideIcon } from "lucide-react";
import Image from "next/image";

const iconMap: Record<string, LucideIcon> = {
  Dumbbell,
  Salad,
  Heart,
  Moon,
};

export function Lifestyle() {
  return (
    <section id="wellness" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Healthy lifestyle"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-navy/90" />
      </div>

      <div className="section-padding relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Healthy Living"
          title="Your Wellness Journey Starts With Nutrition"
          subtitle="Healthy living starts with good nutrition, consistency, and the right support."
          light
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {lifestylePillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon] ?? Heart;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blue/30">
                  <Icon className="h-8 w-8 text-brand-sky" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-white/70">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
