"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const upcomingBookings = [
  { id: 1, service: "Hydra-Glow Facial", date: "April 22, 2026", time: "11:00 AM", stylist: "Priya Mehta", status: "confirmed", price: 4500 },
  { id: 2, service: "Luxury Gel Manicure", date: "April 28, 2026", time: "02:30 PM", stylist: "Roshni Iyer", status: "confirmed", price: 1500 },
];

const pastBookings = [
  { id: 3, service: "Signature Blowout", date: "April 10, 2026", time: "10:00 AM", stylist: "Aria Sharma", status: "completed", price: 1500 },
  { id: 4, service: "Royal Aromatherapy Massage", date: "March 28, 2026", time: "03:00 PM", stylist: "Kavya Nair", status: "completed", price: 5000 },
  { id: 5, service: "Keratin Smoothing", date: "March 15, 2026", time: "11:30 AM", stylist: "Aria Sharma", status: "completed", price: 6500 },
];

const tabs = ["Upcoming", "History", "Favorites", "Profile"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("Upcoming");

  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-6 lg:pt-32 lg:pb-8 bg-section-alt">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-1 block font-body font-medium">✦ My Account</span>
                <h1 className="font-heading text-2xl sm:text-3xl text-charcoal font-medium">Welcome back, Sneha</h1>
                <p className="text-charcoal-muted text-sm font-body mt-0.5">Member since March 2024 · Gold Tier</p>
              </div>
              <Link href="/booking">
                <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-luxury text-[0.6875rem]">New Booking</motion.span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-section-alt pb-6">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Total Visits", value: "24" },
              { label: "Loyalty Points", value: "2,450" },
              { label: "Saved", value: "₹8,200" },
              { label: "Next Reward", value: "550 pts" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.04}>
                <div className="glass-card p-4 lg:p-5">
                  <span className="text-[0.625rem] uppercase tracking-[0.12em] text-charcoal-muted font-body">{stat.label}</span>
                  <span className="block font-heading text-xl text-charcoal mt-0.5 font-medium">{stat.value}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-b border-beige/40 sticky top-16 lg:top-[72px] z-40 bg-background/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-[0.6875rem] uppercase tracking-[0.12em] font-medium whitespace-nowrap border-b-2 transition-all font-body ${
                  activeTab === tab ? "border-gold text-charcoal" : "border-transparent text-charcoal-muted hover:text-charcoal"
                }`} id={`tab-${tab.toLowerCase()}`}
              >{tab}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 lg:py-10 min-h-[45vh]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          {activeTab === "Upcoming" && (
            <div>
              <h2 className="font-heading text-lg text-charcoal mb-4 font-medium">Upcoming Appointments</h2>
              <div className="space-y-3">
                {upcomingBookings.map((b, i) => (
                  <ScrollReveal key={b.id} delay={i * 0.04}>
                    <motion.div whileHover={{ y: -2 }}
                      className="glass-card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-[0.9375rem] text-charcoal font-medium">{b.service}</h3>
                        <p className="text-sm text-charcoal-muted font-body mt-0.5">{b.date} at {b.time} · {b.stylist}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gold font-medium text-sm font-body">₹{b.price.toLocaleString()}</span>
                        <span className="px-2.5 py-0.5 bg-gold/10 text-gold text-[0.6rem] uppercase tracking-wider font-medium rounded-md font-body">
                          {b.status}
                        </span>
                        <button className="text-[0.6875rem] text-charcoal-muted hover:text-red-500 uppercase tracking-wider transition-colors font-body">Cancel</button>
                      </div>
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {activeTab === "History" && (
            <div>
              <h2 className="font-heading text-lg text-charcoal mb-4 font-medium">Past Appointments</h2>
              <div className="space-y-3">
                {pastBookings.map((b, i) => (
                  <ScrollReveal key={b.id} delay={i * 0.04}>
                    <div className="glass-card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-[0.9375rem] text-charcoal font-medium">{b.service}</h3>
                        <p className="text-sm text-charcoal-muted font-body mt-0.5">{b.date} at {b.time} · {b.stylist}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-charcoal-muted font-medium text-sm font-body">₹{b.price.toLocaleString()}</span>
                        <span className="px-2.5 py-0.5 bg-cream-dark text-charcoal-muted text-[0.6rem] uppercase tracking-wider font-medium rounded-md font-body">{b.status}</span>
                        <Link href="/booking" className="text-[0.6875rem] text-gold uppercase tracking-wider font-medium hover:text-gold-dark transition-colors font-body">Rebook</Link>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Favorites" && (
            <div className="text-center py-12">
              <span className="text-3xl mb-3 block">♡</span>
              <h3 className="font-heading text-lg text-charcoal mb-1 font-medium">Your Favorites</h3>
              <p className="text-charcoal-muted text-sm font-body mb-5">Save services for quick rebooking</p>
              <Link href="/services" className="btn-luxury-outline text-[0.6875rem]">Browse Services</Link>
            </div>
          )}

          {activeTab === "Profile" && (
            <div className="max-w-md">
              <h2 className="font-heading text-lg text-charcoal mb-5 font-medium">Profile Settings</h2>
              <div className="space-y-5">
                <div><label className="form-label" htmlFor="profile-name">Full Name</label><input type="text" id="profile-name" defaultValue="Sneha Reddy" className="form-input" /></div>
                <div><label className="form-label" htmlFor="profile-email">Email</label><input type="email" id="profile-email" defaultValue="sneha@example.com" className="form-input" /></div>
                <div><label className="form-label" htmlFor="profile-phone">Phone</label><input type="tel" id="profile-phone" defaultValue="+91 98765 43210" className="form-input" /></div>
                <motion.button whileTap={{ scale: 0.97 }} className="btn-luxury text-[0.6875rem]" id="profile-save">Save Changes</motion.button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
