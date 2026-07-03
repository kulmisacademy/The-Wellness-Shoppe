"use client";

import { aboutContent } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { Eye, Heart, Target } from "lucide-react";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="section-padding-sm bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-brand opacity-10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl shadow-premium">
              <Image
                src="/products/product-10.jpg"
                alt="Prime Nutrition Whey Protein - Build Clean Strength"
                width={600}
                height={500}
                className="h-[400px] w-full object-cover object-center lg:h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
            </div>
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="About Us"
              title="Somalia's Premium Wellness Destination"
              subtitle="The Wellness Shoppe is your trusted partner for authentic sports nutrition, supplements, and healthy living products in Mogadishu."
              align="left"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 text-gray-600 leading-relaxed"
            >
              We specialize in premium imported supplements from world-renowned brands.
              Whether you&apos;re building muscle, losing fat, improving health, or
              enhancing athletic performance — we provide the products and expert guidance
              you need to succeed.
            </motion.p>

            <div className="space-y-6">
              {[
                {
                  icon: Target,
                  title: "Our Mission",
                  text: aboutContent.mission,
                },
                {
                  icon: Eye,
                  title: "Our Vision",
                  text: aboutContent.vision,
                },
                {
                  icon: Heart,
                  title: "Core Values",
                  text: aboutContent.values.join(" · "),
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="glass-card flex gap-4 p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light">
                    <item.icon className="h-6 w-6 text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
