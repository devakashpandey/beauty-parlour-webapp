"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { teamMembers } from "@/data/team";

const values = [
  {
    icon: "✦",
    title: "Uncompromising Quality",
    description: "Only the finest products from globally recognized brands for premium results.",
  },
  {
    icon: "◈",
    title: "Bespoke Experiences",
    description: "Every treatment is tailored to you. No two visits are alike.",
  },
  {
    icon: "❖",
    title: "Expert Artisans",
    description: "Internationally trained professionals with decades of combined expertise.",
  },
  {
    icon: "◆",
    title: "Serene Environment",
    description: "A sanctuary where the world fades away and beauty takes center stage.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-14 lg:pt-32 lg:pb-18 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/about.png" alt="Aurélia salon" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/45 to-charcoal/25" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-3 block font-body font-medium">
              ✦ Our Story
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight mb-3 font-medium">
              The Art of <span className="italic text-gold-light">Beauty</span>
            </h1>
            <p className="text-cream/65 text-base max-w-lg font-body">
              Founded on a passion for perfection, redefining luxury beauty since 2010.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <ScrollReveal>
              <div className="relative h-[400px] overflow-hidden rounded-2xl">
                <Image src="/images/hero.png" alt="Inside Aurélia" fill className="object-cover" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div>
                <span className="gold-line mb-5" />
                <h2 className="font-heading text-2xl lg:text-3xl text-charcoal mb-5 leading-snug font-medium">
                  Where Passion Meets Precision
                </h2>
                <div className="space-y-4 text-charcoal-muted text-[0.9375rem] leading-relaxed font-body">
                  <p>
                    Aurélia was born from a singular vision — to create a beauty
                    destination that transcends the ordinary. Our founder envisioned
                    a space where every individual could experience the transformative
                    power of expert beauty care.
                  </p>
                  <p>
                    What began as a boutique salon has grown into one of the most
                    sought-after beauty destinations. Yet our commitment to
                    personalized service remains as strong as day one.
                  </p>
                  <p>
                    Every detail — from our curated products to our bespoke
                    treatments — is thoughtfully designed for those who accept
                    nothing less than exceptional.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-section-alt py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="text-[0.625rem] uppercase tracking-[0.25em] text-gold mb-3 block font-body font-medium">Our Philosophy</span>
              <h2 className="font-heading text-2xl lg:text-3xl text-charcoal font-medium">What Sets Us Apart</h2>
              <div className="section-divider mt-4" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -3 }} className="glass-card p-6 lg:p-7 h-full">
                  <span className="text-gold text-lg mb-3 block">{value.icon}</span>
                  <h3 className="font-heading text-lg text-charcoal mb-2 font-medium">{value.title}</h3>
                  <p className="text-charcoal-muted text-sm leading-relaxed font-body">{value.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="text-[0.625rem] uppercase tracking-[0.25em] text-gold mb-3 block font-body font-medium">Our Artisans</span>
              <h2 className="font-heading text-2xl lg:text-3xl text-charcoal font-medium">The Talent Behind the Magic</h2>
              <p className="text-charcoal-muted max-w-lg mx-auto mt-2 text-sm font-body">
                Handpicked for exceptional skill, passion, and dedication.
              </p>
              <div className="section-divider mt-4" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 0.06}>
                <motion.div whileHover={{ y: -3 }} className="group">
                  <div className="relative h-60 overflow-hidden rounded-2xl mb-4">
                    <Image src={member.image} alt={member.name} fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <h3 className="font-heading text-lg text-charcoal font-medium">{member.name}</h3>
                  <p className="text-gold text-[0.6875rem] uppercase tracking-[0.12em] font-body mt-0.5">{member.role}</p>
                  <p className="text-charcoal-muted text-sm font-body mt-1">
                    {member.specialization} · {member.experience}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-charcoal py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "2010", label: "Founded" },
              { value: "25,000+", label: "Clients Served" },
              { value: "50+", label: "Team Members" },
              { value: "15+", label: "Industry Awards" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.08}>
                <div className="text-center">
                  <span className="block font-heading text-2xl lg:text-3xl text-gold font-medium">{stat.value}</span>
                  <span className="text-cream/40 text-[0.625rem] uppercase tracking-[0.15em] font-body">{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 lg:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-2xl lg:text-3xl text-charcoal mb-3 leading-snug font-medium">
              Experience the Aurélia <span className="italic text-gold-dark">Difference</span>
            </h2>
            <p className="text-charcoal-muted text-sm mb-6 max-w-md mx-auto font-body">
              Discover why thousands of discerning clients trust us with their beauty.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/booking">
                <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-luxury">
                  Book an Appointment
                </motion.span>
              </Link>
              <Link href="/contact">
                <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-luxury-outline">
                  Get in Touch
                </motion.span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
