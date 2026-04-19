"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import { services, serviceCategories } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { teamMembers } from "@/data/team";

const popularServices = services.filter((s) => s.popular);

const stats = [
  { value: "15+", label: "Years" },
  { value: "25K+", label: "Clients" },
  { value: "50+", label: "Artisans" },
  { value: "98%", label: "Satisfaction" },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 1.06]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative h-screen min-h-[680px] max-h-[960px] flex items-center overflow-hidden">
        {/* Background image with parallax */}
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Aurélia luxury beauty salon"
            fill
            className="object-cover"
            priority
          />
          {/* Multi-layer gradient for cinematic depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/35 to-charcoal/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-transparent to-transparent" />
          {/* Gold vignette glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(201,169,110,0.06)_0%,transparent_60%)]" />
        </motion.div>

        {/* Floating decorative particles */}
        <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
          {[
            { top: "15%", left: "75%", delay: 0, dur: 6 },
            { top: "25%", left: "85%", delay: 1.5, dur: 7 },
            { top: "60%", left: "80%", delay: 3, dur: 5 },
            { top: "45%", left: "70%", delay: 0.8, dur: 8 },
            { top: "70%", left: "90%", delay: 2.2, dur: 6.5 },
            { top: "10%", left: "65%", delay: 4, dur: 7 },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0, 0.5, 0], y: [-10, -30, -10] }}
              transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
              className="absolute w-1 h-1 bg-gold/40 rounded-full"
              style={{ top: p.top, left: p.left }}
            />
          ))}
        </div>

        {/* Decorative corner ornament — top right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute top-8 right-8 lg:top-24 lg:right-12 z-[3] pointer-events-none hidden md:block"
        >
          <div className="w-20 h-20 border-t border-r border-gold/20 rounded-tr-lg" />
        </motion.div>

        {/* Decorative corner ornament — bottom left */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-28 left-8 lg:bottom-36 lg:left-12 z-[3] pointer-events-none hidden md:block"
        >
          <div className="w-20 h-20 border-b border-l border-gold/20 rounded-bl-lg" />
        </motion.div>

        {/* Vertical gold accent line */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="absolute left-8 lg:left-12 top-1/3 w-[1px] h-24 bg-gradient-to-b from-transparent via-gold/40 to-transparent z-[3] origin-top hidden md:block"
        />

        {/* Main content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 w-full pb-32 sm:pb-0"
        >
          <div className="max-w-2xl">
            {/* Premium label with decorative lines */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-[1px] bg-gold/50" />
              <span className="text-[0.6rem] uppercase tracking-[0.35em] text-gold font-body font-medium">
                Luxury Beauty & Spa
              </span>
              <span className="w-8 h-[1px] bg-gold/50" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="font-heading text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] text-cream leading-[1.05] mb-5 font-medium"
            >
              Where Beauty
              <br />
              Becomes{" "}
              <span className="italic text-gradient-gold">Artistry</span>
            </motion.h1>

            {/* Decorative line under heading */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 64, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
              className="h-[2px] bg-gradient-to-r from-gold to-gold/20 mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="text-cream/60 text-[1rem] sm:text-[1.0625rem] leading-[1.7] max-w-lg mb-10 font-body"
            >
              Bespoke beauty treatments crafted by master artisans in an
              atmosphere of timeless elegance. Experience the intersection of
              luxury and transformation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/booking">
                <motion.span
                  whileHover={{ scale: 1.03, boxShadow: "0 8px 32px rgba(201,169,110,0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-gold text-charcoal text-[0.625rem] sm:text-[0.6875rem] uppercase tracking-[0.14em] font-semibold rounded-xl hover:bg-gold-light transition-all duration-300 font-body"
                >
                  <span>Book Your Experience</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </motion.span>
              </Link>
              <Link href="/services">
                <motion.span
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(250,247,242,0.08)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border border-cream/20 text-cream text-[0.625rem] sm:text-[0.6875rem] uppercase tracking-[0.14em] font-medium rounded-xl transition-all duration-300 font-body"
                >
                  Explore Services
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom glass stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 z-10"
        >
          <div className="bg-charcoal/60 backdrop-blur-xl border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 lg:py-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-8 lg:gap-8">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                    className="text-center md:text-left lg:text-center"
                  >
                    <span className="block font-heading text-xl sm:text-2xl lg:text-3xl text-gold font-medium">
                      {stat.value}
                    </span>
                    <span className="text-cream/40 text-[0.55rem] sm:text-[0.75rem] uppercase tracking-[0.2em] font-body font-medium">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-32 lg:bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 hidden sm:flex"
        >
          <span className="text-cream/30 text-[0.625rem] uppercase tracking-[0.3em] font-body font-medium">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-7 bg-gradient-to-b from-gold/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ===== SERVICE CATEGORIES ===== */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <SectionHeader
              label="Our Expertise"
              title="Curated Beauty Services"
              description="Every service is a bespoke experience, designed with precision and delivered with passion."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceCategories.map((category, i) => (
              <ScrollReveal key={category.name} delay={i * 0.06}>
                <Link href="/services" className="group block">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="relative h-64 overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/15 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="text-gold text-base mb-1 block">
                        {category.icon}
                      </span>
                      <h3 className="font-heading text-xl text-cream font-medium mb-0.5">
                        {category.name}
                      </h3>
                      <p className="text-cream/55 text-[0.8125rem] font-body">
                        {category.description}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== POPULAR SERVICES ===== */}
      <section className="bg-section-alt py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <SectionHeader
              label="Most Loved"
              title="Signature Treatments"
              description="Our most sought-after treatments, delivering transformative results with unwavering luxury."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularServices.slice(0, 6).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="text-center mt-10">
              <Link href="/services" className="btn-luxury-outline">
                View All Services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TRANSFORMATIONS (Before & After) ===== */}
      <section className="py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <SectionHeader
              label="The Transformation"
              title="Real Results, Real Beauty"
              description="Witness the transformative power of our expert treatments and premium products."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hair Transform */}
            <ScrollReveal delay={0.1}>
              <div className="group relative overflow-hidden rounded-2xl border border-card-border shadow-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/hair_transform.png"
                    alt="Hair Transformation Before and After"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlays */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/60 backdrop-blur-md text-cream text-[0.625rem] uppercase tracking-widest rounded-lg font-body">
                    Before
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gold/90 text-charcoal text-[0.625rem] uppercase tracking-widest rounded-lg font-body font-medium">
                    After
                  </div>
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-heading text-lg text-charcoal font-medium">Signature Hair Revitalization</h3>
                  <p className="text-charcoal-muted text-[0.8125rem] font-body mt-1">Deep conditioning & expert color correction for luminous shine.</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Skin Transform */}
            <ScrollReveal delay={0.2}>
              <div className="group relative overflow-hidden rounded-2xl border border-card-border shadow-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/skin_transform.png"
                    alt="Skin Transformation Before and After"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlays */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/60 backdrop-blur-md text-cream text-[0.625rem] uppercase tracking-widest rounded-lg font-body">
                    Before
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gold/90 text-charcoal text-[0.625rem] uppercase tracking-widest rounded-lg font-body font-medium">
                    After
                  </div>
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-heading text-lg text-charcoal font-medium">Luminous Glass Facial</h3>
                  <p className="text-charcoal-muted text-[0.8125rem] font-body mt-1">Advanced hydration & rejuvenation for a flawless, radiant glow.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE BANNER ===== */}
      <section className="relative py-20 lg:py-24 overflow-hidden">
        <Image
          src="/images/spa.png"
          alt="Luxury spa experience"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="relative z-10 max-w-3xl mx-auto px-5 lg:px-10 text-center">
          <ScrollReveal>
            <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-3 block font-body font-medium">
              The Aurélia Difference
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl text-cream leading-snug mb-4 font-medium">
              A Sanctuary of Beauty,{" "}
              <span className="italic text-gold-light">Redefined</span>
            </h2>
            <p className="text-cream/55 text-sm leading-relaxed max-w-xl mx-auto mb-8 font-body">
              Every detail is curated for your comfort — from premium products
              to our serene environment, designed to elevate your experience.
            </p>
            <Link href="/booking">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center px-7 py-3.5 bg-gold text-charcoal text-[0.6875rem] uppercase tracking-[0.12em] font-medium rounded-xl hover:bg-gold-light transition-colors font-body"
              >
                Reserve Your Visit
              </motion.span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <SectionHeader
              label="Our Artisans"
              title="Meet the Masters"
              description="World-class beauty professionals with decades of combined expertise and passion."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.slice(0, 3).map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="group text-center"
                >
                  <div className="relative w-40 h-40 mx-auto mb-4 overflow-hidden rounded-2xl border border-beige/40 group-hover:border-gold/20 transition-colors duration-500">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-heading text-lg text-charcoal font-medium">
                    {member.name}
                  </h3>
                  <p className="text-charcoal-muted text-[0.8125rem] font-body mt-0.5">
                    {member.role}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="text-center mt-8">
              <Link href="/about" className="btn-luxury-outline">
                Meet the Full Team
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-section-alt py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <SectionHeader
              label="Client Stories"
              title="Words of Elegance"
              description="Experiences that speak to the care, precision, and luxury of every visit."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bg-charcoal py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 lg:px-10 text-center">
          <ScrollReveal>
            <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-3 block font-body font-medium">
              Begin Your Journey
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl text-cream leading-snug mb-4 font-medium">
              Your Most Beautiful Self{" "}
              <span className="italic text-gold-light">Awaits</span>
            </h2>
            <p className="text-cream/45 text-sm leading-relaxed max-w-lg mx-auto mb-8 font-body">
              Book your consultation and discover why discerning clients choose
              Aurélia as their beauty sanctuary.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/booking">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center px-7 py-3.5 bg-gold text-charcoal text-[0.6875rem] uppercase tracking-[0.12em] font-medium rounded-xl hover:bg-gold-light transition-colors font-body"
                >
                  Book Appointment
                </motion.span>
              </Link>
              <Link href="/contact">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center px-7 py-3.5 border border-cream/15 text-cream text-[0.6875rem] uppercase tracking-[0.12em] font-medium rounded-xl hover:bg-cream/8 transition-colors font-body"
                >
                  Contact Us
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
