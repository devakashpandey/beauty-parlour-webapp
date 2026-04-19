"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const footerLinks = {
  services: [
    { label: "Hair Styling", href: "/services" },
    { label: "Skincare", href: "/services" },
    { label: "Spa & Wellness", href: "/services" },
    { label: "Bridal", href: "/services" },
    { label: "Nails", href: "/services" },
    { label: "Makeup", href: "/services" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about" },
    { label: "Careers", href: "/contact" },
    { label: "Press", href: "/contact" },
  ],
  support: [
    { label: "Book Appointment", href: "/booking" },
    { label: "Contact Us", href: "/contact" },
    { label: "Gift Cards", href: "/contact" },
    { label: "FAQs", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      {/* Newsletter */}
      <div className="border-b border-white/8">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl lg:text-2xl text-cream font-medium mb-1">
                Join the Inner Circle
              </h3>
              <p className="text-cream/40 text-sm font-body">
                Exclusive offers, beauty tips & early access.
              </p>
            </div>
            <div className="flex w-full lg:w-auto gap-0">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 lg:w-72 px-4 py-3 bg-white/5 border border-white/10 text-cream text-sm placeholder:text-cream/25 focus:border-gold/50 focus:outline-none rounded-l-lg font-body"
                id="newsletter-email"
              />
              <button className="px-5 py-3 bg-gold text-charcoal text-[0.6875rem] uppercase tracking-[0.12em] font-medium hover:bg-gold-light transition-colors rounded-r-lg font-body">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/">
              <span className="font-heading text-2xl text-cream tracking-wide font-medium">
                Aurélia
              </span>
            </Link>
            <p className="text-cream/35 text-sm leading-relaxed mt-3 max-w-xs font-body">
              Where beauty meets artistry. Premium services crafted with passion
              and precision.
            </p>
            <div className="flex gap-3 mt-5">
              {["In", "Fb", "Pi"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -2 }}
                  className="w-9 h-9 flex items-center justify-center border border-white/10 text-cream/40 text-xs rounded-lg hover:border-gold/40 hover:text-gold transition-all font-body"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Services", links: footerLinks.services },
            { title: "Company", links: footerLinks.company },
            { title: "Support", links: footerLinks.support },
          ].map((section) => (
            <div key={section.title}>
              <h4 className="text-[0.625rem] uppercase tracking-[0.18em] text-gold mb-4 font-body font-medium">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/40 hover:text-cream transition-colors font-body"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/25 text-xs tracking-wider font-body">
            © 2026 Aurélia Beauty & Spa
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-cream/25 text-xs hover:text-cream/50 transition-colors font-body">
              Privacy
            </a>
            <a href="#" className="text-cream/25 text-xs hover:text-cream/50 transition-colors font-body">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
