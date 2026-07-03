"use client";

import { siteConfig, navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/90 shadow-glass backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="#home" className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt={siteConfig.name}
              width={48}
              height={48}
              className="h-10 w-10 rounded-xl object-cover sm:h-12 sm:w-12"
              priority
            />
            <span
              className={cn(
                "hidden font-heading text-sm font-bold uppercase tracking-wide sm:block lg:text-base",
                scrolled ? "text-brand-navy" : "text-white drop-shadow-md"
              )}
            >
              The Wellness Shoppe
            </span>
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-blue",
                  scrolled ? "text-brand-navy/80" : "text-white/90 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="#products" variant="primary" size="sm">
              Shop Now
            </Button>
            <Button
              href={siteConfig.social.whatsapp}
              variant="whatsapp"
              size="sm"
              external
            >
              WhatsApp
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="#products"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl transition",
                scrolled
                  ? "bg-brand-light text-brand-navy"
                  : "bg-white/15 text-white backdrop-blur-sm"
              )}
              aria-label="Shop products"
            >
              <ShoppingBag className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "rounded-xl p-2",
                scrolled ? "text-brand-navy" : "text-white"
              )}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] z-40 border-b border-white/20 bg-white/95 p-6 shadow-premium backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-brand-navy hover:text-brand-blue"
                >
                  {link.label}
                </Link>
              ))}
              <Button href="#products" variant="primary" size="md">
                Shop Products
              </Button>
              <Button
                href={siteConfig.social.whatsapp}
                variant="whatsapp"
                size="md"
                external
              >
                WhatsApp Order
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
