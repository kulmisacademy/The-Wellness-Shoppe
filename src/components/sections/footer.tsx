"use client";

import { categories, navLinks, siteConfig } from "@/lib/data";
import { motion } from "framer-motion";
import { Facebook, Instagram, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#home" className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt={siteConfig.name}
                width={56}
                height={56}
                className="h-14 w-14 rounded-xl object-cover"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Somalia&apos;s trusted destination for premium sports nutrition,
              supplements, and wellness products.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: MessageCircle, href: siteConfig.social.whatsapp, label: "WhatsApp" },
                { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
                { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-brand-blue"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold">Quick Links</h4>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold">Categories</h4>
            <ul className="mt-4 space-y-3">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.name}>
                  <Link
                    href="#products"
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>{siteConfig.phones[0]}</li>
              <li>{siteConfig.phones[1]}</li>
              <li>{siteConfig.address}</li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <Link href="#" className="text-sm text-white/50 hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <motion.a
      href={siteConfig.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift sm:bottom-6 sm:right-6"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  );
}
