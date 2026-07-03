"use client";

import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ShieldCheck, Star } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[520px] overflow-hidden lg:min-h-[580px]">
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="The Wellness Shoppe - Premium Supplements"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/55 to-brand-navy/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"
            >
              <ShieldCheck className="h-4 w-4 text-brand-green" />
              Somalia&apos;s Trusted Wellness Destination
            </motion.div>

            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {siteConfig.tagline}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#products" variant="primary" size="lg">
                Shop Products
              </Button>
              <Button
                href={siteConfig.social.whatsapp}
                variant="whatsapp"
                size="lg"
                external
              >
                WhatsApp Order
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-yellow-400 text-yellow-400"
                />
              ))}
              <span className="text-sm text-white/80">
                Trusted by thousands of customers
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="lg:hidden"
          >
            <div className="glass-card overflow-hidden p-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src="/products/product-6.jpg"
                  alt="Prime Nutrition Whey Protein"
                  fill
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block"
          >
            <div className="glass-card overflow-hidden p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/products/product-6.jpg"
                  alt="Prime Nutrition Whey Protein - Recovery and body repair"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 480px"
                />
              </div>
              <div className="px-4 py-4 text-center">
                <p className="font-heading text-base font-bold text-brand-navy">
                  Premium. Authentic. Trusted.
                </p>
                <p className="mt-1 text-sm text-gray-600">{siteConfig.address}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
