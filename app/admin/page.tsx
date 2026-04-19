"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const todayBookings = [
  { id: 1, client: "Sneha Reddy", service: "Hydra-Glow Facial", time: "11:00 AM", stylist: "Priya Mehta", status: "confirmed", price: 4500 },
  { id: 2, client: "Aditi Verma", service: "Signature Blowout", time: "11:30 AM", stylist: "Aria Sharma", status: "in-progress", price: 1500 },
  { id: 3, client: "Isha Joshi", service: "Royal Aromatherapy Massage", time: "01:00 PM", stylist: "Kavya Nair", status: "confirmed", price: 5000 },
  { id: 4, client: "Riya Khanna", service: "Luxury Gel Manicure", time: "02:30 PM", stylist: "Roshni Iyer", status: "confirmed", price: 1500 },
  { id: 5, client: "Nandini Pillai", service: "Balayage & Highlights", time: "03:00 PM", stylist: "Aria Sharma", status: "pending", price: 8000 },
  { id: 6, client: "Tara Singh", service: "Party Glam Makeup", time: "05:00 PM", stylist: "Ananya Gupta", status: "confirmed", price: 4000 },
];

const revenueData = [
  { month: "Jan", revenue: 485000 },
  { month: "Feb", revenue: 520000 },
  { month: "Mar", revenue: 610000 },
  { month: "Apr", revenue: 580000 },
];

const adminTabs = ["Overview", "Bookings", "Revenue", "Staff"];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("Overview");

  const statusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-gold/10 text-gold";
      case "in-progress": return "bg-green-50 text-green-600";
      case "pending": return "bg-amber-50 text-amber-600";
      default: return "bg-beige/40 text-charcoal-muted";
    }
  };

  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-6 lg:pt-32 lg:pb-8 bg-charcoal">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-1 block font-body font-medium">✦ Admin Panel</span>
                <h1 className="font-heading text-2xl sm:text-3xl text-cream font-medium">Dashboard</h1>
                <p className="text-cream/45 text-sm font-body mt-0.5">Saturday, April 19, 2026 · 6 appointments</p>
              </div>
              <div className="flex gap-2">
                <motion.button whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 border border-cream/15 text-cream text-[0.6875rem] uppercase tracking-[0.12em] rounded-lg hover:bg-cream/8 transition-colors font-body">
                  Export
                </motion.button>
                <motion.button whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 bg-gold text-charcoal text-[0.6875rem] uppercase tracking-[0.12em] font-medium rounded-lg hover:bg-gold-light transition-colors font-body">
                  + New Booking
                </motion.button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* KPIs */}
      <section className="bg-charcoal pb-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Today's Revenue", value: "₹24,500", change: "+12%", positive: true },
              { label: "Appointments", value: "6", change: "+2", positive: true },
              { label: "Monthly Revenue", value: "₹5,80,000", change: "+8.5%", positive: true },
              { label: "Retention", value: "94%", change: "+1.2%", positive: true },
            ].map((kpi, i) => (
              <ScrollReveal key={kpi.label} delay={i * 0.04}>
                <div className="p-4 border border-white/8 bg-white/5 rounded-xl">
                  <span className="text-[0.625rem] uppercase tracking-[0.12em] text-cream/45 font-body">{kpi.label}</span>
                  <div className="flex items-end gap-1.5 mt-1">
                    <span className="font-heading text-xl text-cream font-medium">{kpi.value}</span>
                    <span className={`text-[0.625rem] ${kpi.positive ? "text-green-400" : "text-red-400"} mb-0.5 font-body`}>{kpi.change}</span>
                  </div>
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
            {adminTabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-[0.6875rem] uppercase tracking-[0.12em] font-medium whitespace-nowrap border-b-2 transition-all font-body ${
                  activeTab === tab ? "border-gold text-charcoal" : "border-transparent text-charcoal-muted hover:text-charcoal"
                }`} id={`admin-tab-${tab.toLowerCase()}`}
              >{tab}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 lg:py-10 min-h-[45vh]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <AnimatePresence mode="wait">
            {(activeTab === "Overview" || activeTab === "Bookings") && (
              <motion.div key="bookings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-lg text-charcoal font-medium">
                    {activeTab === "Overview" ? "Today's Schedule" : "All Bookings"}
                  </h2>
                  <span className="text-[0.625rem] text-charcoal-muted uppercase tracking-wider font-body">{todayBookings.length} appointments</span>
                </div>
                <div className="overflow-x-auto rounded-xl border border-beige/30">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-beige/40 bg-cream/30">
                        {["Time", "Client", "Service", "Stylist", "Status", "Amount"].map((h, i) => (
                          <th key={h} className={`py-3 px-4 text-[0.6rem] uppercase tracking-[0.15em] text-charcoal-muted font-medium font-body ${i === 5 ? "text-right" : "text-left"}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {todayBookings.map((b, i) => (
                        <motion.tr key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                          className="border-b border-beige/20 hover:bg-cream/20 transition-colors">
                          <td className="py-3 px-4 text-sm text-charcoal font-body">{b.time}</td>
                          <td className="py-3 px-4 text-sm font-medium text-charcoal font-body">{b.client}</td>
                          <td className="py-3 px-4 text-sm text-charcoal-muted font-body">{b.service}</td>
                          <td className="py-3 px-4 text-sm text-charcoal-muted font-body">{b.stylist}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 text-[0.6rem] uppercase tracking-wider font-medium rounded-md font-body ${statusColor(b.status)}`}>{b.status}</span>
                          </td>
                          <td className="py-3 px-4 text-right text-sm text-gold font-medium font-body">₹{b.price.toLocaleString()}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 p-4 bg-section-alt rounded-xl flex justify-between items-center">
                  <span className="text-[0.625rem] uppercase tracking-wider text-charcoal-muted font-body">Total today</span>
                  <span className="font-heading text-lg text-gold font-medium">₹{todayBookings.reduce((s, b) => s + b.price, 0).toLocaleString()}</span>
                </div>
              </motion.div>
            )}

            {activeTab === "Revenue" && (
              <motion.div key="revenue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="font-heading text-lg text-charcoal mb-4 font-medium">Revenue Overview</h2>
                <div className="glass-card p-6">
                  <div className="flex items-end gap-5 h-48">
                    {revenueData.map((item, i) => {
                      const max = Math.max(...revenueData.map((d) => d.revenue));
                      return (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-1.5">
                          <span className="text-[0.625rem] text-charcoal-muted font-body">₹{(item.revenue / 1000).toFixed(0)}K</span>
                          <motion.div initial={{ height: 0 }} animate={{ height: `${(item.revenue / max) * 100}%` }}
                            transition={{ delay: i * 0.12, duration: 0.5 }}
                            className="w-full bg-gradient-to-t from-gold to-gold-light rounded-t-lg max-w-14" />
                          <span className="text-[0.625rem] text-charcoal-muted font-medium font-body">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                  {[
                    { label: "Hair Services", value: "₹1,85,000", share: "32%" },
                    { label: "Spa & Skin", value: "₹2,10,000", share: "36%" },
                    { label: "Bridal & Makeup", value: "₹1,85,000", share: "32%" },
                  ].map((item) => (
                    <div key={item.label} className="glass-card p-4">
                      <span className="text-[0.625rem] uppercase tracking-[0.12em] text-charcoal-muted font-body">{item.label}</span>
                      <div className="flex items-end justify-between mt-1">
                        <span className="font-heading text-base text-charcoal font-medium">{item.value}</span>
                        <span className="text-[0.625rem] text-gold font-body">{item.share}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "Staff" && (
              <motion.div key="staff" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="font-heading text-lg text-charcoal mb-4 font-medium">Staff Performance</h2>
                <div className="space-y-3">
                  {[
                    { name: "Aria Sharma", role: "Master Stylist", clients: 42, revenue: "₹1,25,000" },
                    { name: "Priya Mehta", role: "Skin Specialist", clients: 38, revenue: "₹1,08,000" },
                    { name: "Kavya Nair", role: "Spa Therapist", clients: 45, revenue: "₹1,35,000" },
                    { name: "Meera Kapoor", role: "Bridal Makeup", clients: 12, revenue: "₹2,40,000" },
                    { name: "Roshni Iyer", role: "Nail Specialist", clients: 52, revenue: "₹78,000" },
                    { name: "Ananya Gupta", role: "Makeup Artist", clients: 28, revenue: "₹95,000" },
                  ].map((staff, i) => (
                    <ScrollReveal key={staff.name} delay={i * 0.04}>
                      <div className="glass-card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <h3 className="font-heading text-[0.9375rem] text-charcoal font-medium">{staff.name}</h3>
                          <p className="text-[0.625rem] text-charcoal-muted uppercase tracking-wider font-body mt-0.5">{staff.role}</p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <span className="block text-sm text-charcoal font-medium font-body">{staff.clients}</span>
                            <span className="text-[0.55rem] text-charcoal-muted uppercase tracking-wider font-body">Clients</span>
                          </div>
                          <div className="text-center">
                            <span className="block text-sm text-gold font-medium font-body">{staff.revenue}</span>
                            <span className="text-[0.55rem] text-charcoal-muted uppercase tracking-wider font-body">Revenue</span>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </>
  );
}
