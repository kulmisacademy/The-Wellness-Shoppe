"use client";

import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactCards = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      detail: siteConfig.phones[0],
      href: siteConfig.social.whatsapp,
      color: "bg-[#25D366]/10 text-[#25D366]",
    },
    {
      icon: Phone,
      title: "Phone",
      detail: siteConfig.phones.join("\n"),
      href: `tel:${siteConfig.phones[0].replace(/\s/g, "")}`,
      color: "bg-brand-light text-brand-blue",
    },
    {
      icon: MapPin,
      title: "Location",
      detail: siteConfig.address,
      href: "#map",
      color: "bg-brand-light text-brand-blue",
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: siteConfig.hours,
      color: "bg-brand-light text-brand-blue",
    },
  ];

  return (
    <section id="contact" className="section-padding-sm bg-gradient-soft scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="We're Here to Help"
          subtitle="Reach out via WhatsApp, phone, or visit us at our store in Mogadishu."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card h-full p-6 transition-shadow hover:shadow-premium"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-brand-navy">{card.title}</h3>
                <p className="mt-2 whitespace-pre-line text-sm text-gray-600">{card.detail}</p>
              </motion.div>
            );

            return card.href ? (
              <a
                key={card.title}
                href={card.href}
                {...(card.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {content}
              </a>
            ) : (
              <div key={card.title}>{content}</div>
            );
          })}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <motion.div
            id="map"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl shadow-premium"
          >
            <div className="flex h-[350px] items-center justify-center bg-brand-light lg:h-full lg:min-h-[400px]">
              <div className="text-center p-8">
                <MapPin className="mx-auto h-12 w-12 text-brand-blue" />
                <p className="mt-4 font-heading text-xl font-bold text-brand-navy">
                  {siteConfig.address}
                </p>
                <p className="mt-2 text-sm text-gray-600">
                  Google Maps integration coming in the full website phase
                </p>
                <Button
                  href="https://maps.google.com/?q=Farah+Ugaas+Mall+Km4+Mogadishu"
                  variant="outline"
                  size="sm"
                  className="mt-6"
                  external
                >
                  Open in Maps
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-card p-8"
          >
            <h3 className="font-heading text-2xl font-bold text-brand-navy">
              Send Us a Message
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Demo form — messages are not sent in this presentation version.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-brand-green/10 p-6 text-center">
                <Mail className="mx-auto h-10 w-10 text-brand-green" />
                <p className="mt-3 font-semibold text-brand-navy">
                  Thank you! We&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
                <textarea
                  placeholder="How can we help you?"
                  rows={4}
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-base font-semibold text-white shadow-premium transition-all duration-300 hover:scale-105 hover:shadow-lift"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
