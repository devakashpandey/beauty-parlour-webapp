"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-10 lg:pt-32 lg:pb-12 bg-section-alt">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-3 block font-body font-medium">
              ✦ Get in Touch
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight mb-3 font-medium">
              We&apos;d Love to <span className="italic text-gold-dark">Hear From You</span>
            </h1>
            <p className="text-charcoal-muted text-base max-w-lg font-body">
              Questions, feedback, or just want to learn more — we&apos;re here.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Info */}
            <ScrollReveal>
              <div>
                <span className="gold-line mb-5" />
                <h2 className="font-heading text-xl lg:text-2xl text-charcoal mb-6 font-medium">Visit Our Salon</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-[0.625rem] uppercase tracking-[0.15em] text-gold mb-2 font-body font-medium">Address</h3>
                    <p className="text-charcoal-muted text-sm leading-relaxed font-body">
                      42, Elgin Road, Malabar Hills<br />Mumbai, Maharashtra 400026
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[0.625rem] uppercase tracking-[0.15em] text-gold mb-2 font-body font-medium">Contact</h3>
                    <div className="space-y-1">
                      <a href="tel:+919876543210" className="block text-charcoal-muted text-sm hover:text-charcoal transition-colors font-body">+91 98765 43210</a>
                      <a href="mailto:hello@aurelia.in" className="block text-charcoal-muted text-sm hover:text-charcoal transition-colors font-body">hello@aurelia.in</a>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[0.625rem] uppercase tracking-[0.15em] text-gold mb-2 font-body font-medium">Hours</h3>
                    <div className="space-y-1 text-charcoal-muted text-sm font-body">
                      <div className="flex justify-between max-w-[240px]"><span>Mon – Fri</span><span>9:00 AM – 8:00 PM</span></div>
                      <div className="flex justify-between max-w-[240px]"><span>Saturday</span><span>9:00 AM – 9:00 PM</span></div>
                      <div className="flex justify-between max-w-[240px]"><span>Sunday</span><span>10:00 AM – 6:00 PM</span></div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[0.625rem] uppercase tracking-[0.15em] text-gold mb-2 font-body font-medium">Follow Us</h3>
                    <div className="flex gap-2">
                      {["Instagram", "Facebook", "Pinterest"].map((s) => (
                        <motion.a key={s} href="#" whileHover={{ y: -2 }}
                          className="px-3 py-1.5 border border-beige/40 text-[0.6875rem] text-charcoal-muted rounded-lg hover:border-gold hover:text-gold transition-all font-body">
                          {s}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={0.15}>
              <div>
                {submitted ? (
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="w-14 h-14 mx-auto mb-5 bg-gold/10 flex items-center justify-center rounded-2xl">
                      <span className="text-xl text-gold">✓</span>
                    </motion.div>
                    <h3 className="font-heading text-xl text-charcoal mb-2 font-medium">Message Sent</h3>
                    <p className="text-charcoal-muted text-sm font-body">We&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="form-label" htmlFor="contact-name">Full Name</label>
                        <input type="text" id="contact-name" required placeholder="Your name" className="form-input" />
                      </div>
                      <div>
                        <label className="form-label" htmlFor="contact-email">Email</label>
                        <input type="email" id="contact-email" required placeholder="you@example.com" className="form-input" />
                      </div>
                    </div>
                    <div>
                      <label className="form-label" htmlFor="contact-phone">Phone</label>
                      <input type="tel" id="contact-phone" placeholder="+91 98765 43210" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="contact-subject">Subject</label>
                      <select id="contact-subject" className="form-input">
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="booking">Booking Question</option>
                        <option value="feedback">Feedback</option>
                        <option value="careers">Careers</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label" htmlFor="contact-message">Message</label>
                      <textarea id="contact-message" required rows={4} placeholder="Tell us how we can help..." className="form-input resize-none" />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      type="submit" className="btn-luxury w-full sm:w-auto" id="contact-submit">
                      Send Message
                    </motion.button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 pb-10">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-beige/30 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.5204789456!2d72.8052!3d18.9553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce40788e1fcb%3A0x5bbee4bfe40bbd7a!2sMalabar%20Hill%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1713500000000!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aurélia Beauty & Spa Location"
                className="w-full h-72 sm:h-96 grayscale hover:grayscale-0 transition-all duration-700"
                id="google-map"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
