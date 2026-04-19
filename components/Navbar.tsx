"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Booking", href: "/booking" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(44,44,44,0.06)]"
          : "bg-white/60 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="font-heading text-[1.375rem] sm:text-[1.625rem] lg:text-[1.75rem] font-medium tracking-wide text-charcoal whitespace-nowrap">
              Aurélia
            </span>
            <span className="hidden sm:block text-[0.5rem] lg:text-[0.55rem] uppercase tracking-[0.2em] text-charcoal-muted leading-tight mt-1 font-body whitespace-nowrap">
              Beauty &<br />Spa
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative group py-1"
              >
                <span
                  className={`text-[0.75rem] uppercase tracking-[0.14em] font-medium font-body transition-colors duration-300 ${
                    pathname === link.href
                      ? "text-charcoal"
                      : "text-charcoal-muted hover:text-charcoal"
                  }`}
                >
                  {link.label}
                </span>
                <span
                  className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                    pathname === link.href
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link href="/booking" className="hidden lg:block">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center px-5 py-2.5 bg-charcoal text-cream text-[0.6875rem] uppercase tracking-[0.12em] font-medium font-body rounded-lg hover:bg-gold hover:text-charcoal transition-all duration-300"
              >
                Book Now
              </motion.span>
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              <motion.span
                animate={{
                  rotate: isOpen ? 45 : 0,
                  y: isOpen ? 7 : 0,
                }}
                className="block w-full h-[1.5px] bg-charcoal origin-center transition-colors"
              />
              <motion.span
                animate={{ opacity: isOpen ? 0 : 1, scaleX: isOpen ? 0 : 1 }}
                className="block w-full h-[1.5px] bg-charcoal"
              />
              <motion.span
                animate={{
                  rotate: isOpen ? -45 : 0,
                  y: isOpen ? -7 : 0,
                }}
                className="block w-full h-[1.5px] bg-charcoal origin-center transition-colors"
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:hidden overflow-hidden"
        >
          <div className="py-4 space-y-1 border-t border-beige/40">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ x: -16, opacity: 0 }}
                animate={
                  isOpen
                    ? { x: 0, opacity: 1 }
                    : { x: -16, opacity: 0 }
                }
                transition={{ delay: i * 0.04, duration: 0.25 }}
              >
                <Link
                  href={link.href}
                  className={`block py-2.5 text-[0.8125rem] uppercase tracking-[0.12em] font-medium font-body transition-colors ${
                    pathname === link.href
                      ? "text-charcoal"
                      : "text-charcoal-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ x: -16, opacity: 0 }}
              animate={
                isOpen ? { x: 0, opacity: 1 } : { x: -16, opacity: 0 }
              }
              transition={{ delay: 0.2, duration: 0.25 }}
              className="pt-3"
            >
              <Link
                href="/booking"
                className="btn-luxury w-full text-center text-[0.6875rem]"
              >
                Book Now
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}
