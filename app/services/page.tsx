"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import { services, serviceCategories } from "@/data/services";
import { ServiceCategory } from "@/types";

const categories: (ServiceCategory | "All")[] = [
  "All",
  "Hair",
  "Skin",
  "Spa",
  "Bridal",
  "Nails",
  "Makeup",
];

export default function ServicesPage() {
  const [active, setActive] = useState<ServiceCategory | "All">("All");
  const filtered =
    active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-14 lg:pt-32 lg:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-section-alt" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.08]">
          <Image src="/images/spa.png" alt="" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-3 block font-body font-medium">
              ✦ Our Services
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight mb-3 font-medium">
              Bespoke Beauty,{" "}
              <span className="italic text-gold-dark">Tailored for You</span>
            </h1>
            <p className="text-charcoal-muted text-base max-w-lg font-body">
              From transformative hair artistry to rejuvenating spa rituals,
              every treatment brings out your most radiant self.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <section className="border-b border-beige/40 sticky top-16 lg:top-[72px] z-40 bg-background/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex overflow-x-auto gap-1 py-3 scrollbar-hide">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActive(cat)}
                whileTap={{ scale: 0.97 }}
                className={`px-4 py-2 text-[0.6875rem] uppercase tracking-[0.12em] font-medium whitespace-nowrap rounded-lg transition-all duration-300 font-body ${
                  active === cat
                    ? "bg-charcoal text-cream"
                    : "text-charcoal-muted hover:text-charcoal hover:bg-cream"
                }`}
                id={`filter-${cat.toLowerCase()}`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          {active !== "All" && (
            <ScrollReveal>
              <div className="mb-8">
                {serviceCategories
                  .filter((c) => c.name === active)
                  .map((cat) => (
                    <div key={cat.name} className="flex items-center gap-3">
                      <span className="text-xl">{cat.icon}</span>
                      <div>
                        <h2 className="font-heading text-xl text-charcoal font-medium">
                          {cat.name}
                        </h2>
                        <p className="text-charcoal-muted text-sm font-body">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </ScrollReveal>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 text-center">
            <p className="text-charcoal-muted text-sm font-body">
              {filtered.length} treatment{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-14 lg:py-18">
        <div className="max-w-3xl mx-auto px-5 lg:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-2xl lg:text-3xl text-cream mb-3 font-medium">
              Ready for{" "}
              <span className="italic text-gold-light">Luxury</span>?
            </h2>
            <p className="text-cream/45 text-sm mb-6 font-body">
              Book your appointment and let our artisans craft your perfect
              experience.
            </p>
            <Link href="/booking">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex px-7 py-3.5 bg-gold text-charcoal text-[0.6875rem] uppercase tracking-[0.12em] font-medium rounded-xl hover:bg-gold-light transition-colors font-body"
              >
                Book Now
              </motion.span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
