"use client";

import { brands } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Brands() {
  const duplicated = [...brands, ...brands];

  return (
    <section id="brands" className="section-padding bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Partners"
          title="Brands We Offer"
          subtitle="Premium international brands you know and trust — all authentic and imported."
        />
      </div>

      <div className="relative mt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

        <div className="flex animate-marquee gap-8 whitespace-nowrap">
          {duplicated.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="inline-flex shrink-0 items-center justify-center rounded-2xl border border-gray-100 bg-white px-10 py-6 shadow-glass transition-shadow hover:shadow-premium"
            >
              <span className="font-heading text-lg font-bold text-brand-navy/80">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
