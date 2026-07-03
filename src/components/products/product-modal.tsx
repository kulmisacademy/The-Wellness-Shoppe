"use client";

import type { Product } from "@/lib/data";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, MessageCircle, Star, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in ${product.name} (${product.brand}) - ${product.price}. Is it available?`
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-lift"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-md transition hover:bg-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid max-h-[90vh] overflow-y-auto lg:grid-cols-2">
          <div className="relative aspect-[4/3] max-h-56 bg-brand-light sm:max-h-none sm:aspect-square lg:aspect-auto lg:min-h-[420px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-2 sm:object-cover sm:p-0"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
              {product.brand} · {product.category}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-brand-navy sm:text-3xl">
              {product.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-semibold text-brand-navy">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                5.0
              </div>
              {product.flavor && (
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-medium text-brand-navy">
                  {product.flavor}
                </span>
              )}
              {product.size && (
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                  {product.size}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>

            <ul className="mt-5 space-y-2">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="h-4 w-4 shrink-0 text-brand-green" />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-gray-100 pt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-heading text-2xl font-extrabold text-brand-navy sm:text-3xl">
                  {product.price}
                </span>
                <a
                  href={`${siteConfig.social.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20BD5A] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
