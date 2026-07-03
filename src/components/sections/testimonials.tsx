"use client";

import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="section-padding bg-gradient-soft overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Customer Success"
          title="Real Results, Real Stories"
          subtitle="Hear from our community of fitness enthusiasts and wellness advocates across Somalia."
        />

        <div className="grid gap-8 sm:grid-cols-2">
          {testimonials.map((testimonial, i) => (
            <motion.blockquote
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-card relative p-8"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-brand-blue/10" />
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              <footer className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-brand font-heading text-lg font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <cite className="not-italic font-heading font-bold text-brand-navy">
                    {testimonial.name}
                  </cite>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
