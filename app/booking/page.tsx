"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { services, serviceCategories } from "@/data/services";
import { teamMembers } from "@/data/team";
import { BookingFormData, ServiceCategory } from "@/types";

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "02:00 PM", "02:30 PM", "03:00 PM",
  "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM",
  "06:30 PM", "07:00 PM",
];

const categories: ServiceCategory[] = ["Hair", "Skin", "Spa", "Bridal", "Nails", "Makeup"];

function BookingForm() {
  const searchParams = useSearchParams();
  const bookingRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Hair");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState<BookingFormData>({
    name: "", email: "", phone: "", service: "", stylist: "", date: "", time: "", notes: "",
  });

  useEffect(() => {
    const serviceId = searchParams.get("service");
    if (serviceId) {
      const found = services.find((s) => s.id === serviceId);
      if (found) {
        setForm((prev) => ({ ...prev, service: serviceId }));
        setActiveCategory(found.category);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (bookingRef.current) {
      bookingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step, isSubmitted]);

  const selectedService = services.find((s) => s.id === form.service);
  const filteredServices = services.filter((s) => s.category === activeCategory);
  const updateForm = (field: keyof BookingFormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const canProceed = () => {
    switch (step) {
      case 1: return form.service !== "";
      case 2: return form.date !== "" && form.time !== "";
      case 3: return form.name !== "" && form.phone !== "";
      default: return false;
    }
  };

  const handleNext = () => {
    if (!canProceed()) return;
    if (step === 3) setIsSubmitted(true);
    else setStep(step + 1);
  };

  const today = new Date().toISOString().split("T")[0];

  /* ---- Sticky Summary Sidebar ---- */
  const SummaryBox = () => (
    <div className="sticky top-24">
      <div className="glass-card p-6">
        <h4 className="text-[0.6875rem] uppercase tracking-[0.2em] text-charcoal-muted mb-5 font-body font-bold">Booking Summary</h4>

        {selectedService ? (
          <div className="space-y-4">
            <div className="pb-4 border-b border-beige/30">
              <p className="text-[0.6875rem] text-gold uppercase tracking-widest font-body font-semibold">{selectedService.category}</p>
              <p className="font-heading text-[1.125rem] text-charcoal font-semibold mt-1">{selectedService.name}</p>
              <p className="text-[0.875rem] text-charcoal-muted font-body mt-1">{selectedService.duration}</p>
            </div>

            {form.stylist && (
              <div className="flex justify-between text-base font-body">
                <span className="text-charcoal-muted">Artisan</span>
                <span className="text-charcoal font-medium">{teamMembers.find((m) => m.id === form.stylist)?.name}</span>
              </div>
            )}
            {form.date && (
              <div className="flex justify-between text-base font-body">
                <span className="text-charcoal-muted">Date</span>
                <span className="text-charcoal font-medium">{form.date}</span>
              </div>
            )}
            {form.time && (
              <div className="flex justify-between text-base font-body">
                <span className="text-charcoal-muted">Time</span>
                <span className="text-charcoal font-medium">{form.time}</span>
              </div>
            )}
            {form.name && step === 3 && (
              <div className="flex justify-between text-base font-body">
                <span className="text-charcoal-muted">Name</span>
                <span className="text-charcoal font-medium">{form.name}</span>
              </div>
            )}

            <div className="flex justify-between pt-4 border-t border-beige/30">
              <span className="text-charcoal font-medium text-base font-body">Total</span>
              <span className="text-gold text-xl font-bold font-body">₹{selectedService.price.toLocaleString()}</span>
            </div>
          </div>
        ) : (
          <p className="text-charcoal-muted text-sm font-body italic">Select a service to begin</p>
        )}
      </div>

      {/* Navigation buttons — desktop only */}
      <div className="hidden lg:flex justify-between mt-5 gap-3">
        {step > 1 ? (
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep(step - 1)} className="btn-luxury-outline flex-1 text-[0.625rem]">Back</motion.button>
        ) : <div className="flex-1" />}
        <motion.button
          whileTap={{ scale: canProceed() ? 0.97 : 1 }}
          onClick={handleNext}
          className={`btn-luxury flex-1 whitespace-nowrap text-[0.625rem] ${!canProceed() ? "opacity-35 cursor-not-allowed" : ""}`}
          id="booking-next-desktop"
        >
          {step === 3 ? "Confirm Booking" : "Continue"}
        </motion.button>
      </div>
    </div>
  );

  return (
    <div ref={bookingRef} className="max-w-6xl mx-auto px-5 lg:px-10 scroll-mt-24">
      {/* Steps indicator */}
      {!isSubmitted && (
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8">
          {[
            { num: 1, label: "Service" },
            { num: 2, label: "Schedule" },
            { num: 3, label: "Details" },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => s.num < step && setStep(s.num)}
                className={`flex items-center gap-1.5 sm:gap-2 ${s.num <= step ? "cursor-pointer" : "cursor-default"}`}
                id={`step-${s.num}`}
              >
                <span className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[0.6875rem] sm:text-xs font-medium rounded-lg transition-all font-body ${
                  s.num === step ? "bg-charcoal text-cream"
                    : s.num < step ? "bg-gold text-charcoal"
                    : "bg-beige/40 text-charcoal-muted"
                }`}>
                  {s.num < step ? "✓" : s.num}
                </span>
                <span className={`hidden xs:block text-[0.625rem] sm:text-[0.6875rem] uppercase tracking-[0.12em] font-body ${
                  s.num === step ? "text-charcoal font-medium" : "text-charcoal-muted"
                }`}>
                  {s.label}
                </span>
              </button>
              {i < 2 && <div className={`w-6 sm:w-10 h-[1px] ${s.num < step ? "bg-gold" : "bg-beige"}`} />}
            </div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-16 h-16 mx-auto mb-6 bg-gold/10 flex items-center justify-center rounded-2xl"
            >
              <span className="text-2xl text-gold">✓</span>
            </motion.div>
            <h2 className="font-heading text-2xl lg:text-3xl text-charcoal mb-3 font-medium">Booking Confirmed</h2>
            <p className="text-charcoal-muted text-sm font-body mb-6">Thank you, {form.name}. Your appointment is confirmed.</p>
            <div className="glass-card p-5 max-w-sm mx-auto text-left space-y-2.5">
              {[
                { l: "Service", v: selectedService?.name },
                { l: "Date", v: form.date },
                { l: "Time", v: form.time },
                ...(form.stylist ? [{ l: "Artisan", v: teamMembers.find((m) => m.id === form.stylist)?.name }] : []),
                { l: "Price", v: `₹${selectedService?.price.toLocaleString()}`, gold: true },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-sm font-body">
                  <span className="text-charcoal-muted">{r.l}</span>
                  <span className={(r as { gold?: boolean }).gold ? "text-gold font-medium" : "text-charcoal font-medium"}>{r.v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            {/* Two-column layout: form left, summary right */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
              {/* LEFT — Main Content */}
              <div>
                {/* ===== STEP 1 ===== */}
                {step === 1 && (
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl text-charcoal mb-2 font-medium">Choose Treatment</h2>
                    <p className="text-charcoal-muted text-sm sm:text-base mb-6 font-body">Pick a category and select your service</p>

                    {/* Category tabs */}
                    <div className="flex overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide -mx-1 px-1">
                      {categories.map((cat) => {
                        const icon = serviceCategories.find((c) => c.name === cat)?.icon;
                        return (
                          <motion.button
                            key={cat}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2.5 text-[0.7rem] uppercase tracking-[0.15em] font-semibold rounded-xl transition-all duration-300 font-body flex items-center gap-2 shrink-0 ${
                              activeCategory === cat
                                ? "bg-charcoal text-white shadow-md"
                                : "bg-cream text-charcoal-muted hover:bg-cream-dark"
                            }`}
                            id={`cat-${cat.toLowerCase()}`}
                          >
                            <span className="text-sm">{icon}</span>
                            {cat}
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Services list */}
                    <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
                      {filteredServices.map((service) => (
                        <motion.button
                          key={service.id}
                          whileTap={{ scale: 0.995 }}
                          onClick={() => updateForm("service", service.id)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 border rounded-2xl transition-all duration-300 ${
                            form.service === service.id
                              ? "border-gold bg-gold/5 shadow-md"
                              : "border-beige hover:border-charcoal/30"
                          }`}
                          id={`service-${service.id}`}
                        >
                          <div className="flex justify-between items-start gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-heading text-[1rem] sm:text-[1.0625rem] text-charcoal font-semibold">{service.name}</h3>
                                {service.popular && (
                                  <span className="shrink-0 px-2 py-0.5 bg-gold/10 text-gold text-[0.55rem] uppercase tracking-[0.15em] font-bold rounded-md font-body">Popular</span>
                                )}
                              </div>
                              <p className="text-charcoal-muted text-[0.8125rem] font-body mt-1 line-clamp-2">{service.description}</p>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className="text-gold font-bold text-base sm:text-lg font-body">₹{service.price.toLocaleString()}</span>
                              <span className="block text-[0.65rem] text-charcoal-muted font-body">{service.duration}</span>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    {/* Artisan selection — compact but readable */}
                    {form.service && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
                        <h3 className="text-[0.625rem] sm:text-[0.6875rem] uppercase tracking-[0.15em] text-charcoal-muted mb-4 font-body font-bold text-center lg:text-left">
                          CHOOSE ARTISAN <span className="normal-case font-medium">(optional)</span>
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {teamMembers.map((member) => (
                            <motion.button
                              key={member.id}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => updateForm("stylist", form.stylist === member.id ? "" : member.id)}
                              className={`py-2.5 px-2.5 border text-center rounded-xl transition-all duration-200 ${
                                form.stylist === member.id ? "border-gold bg-gold/5" : "border-beige hover:border-charcoal/20 shadow-sm"
                              }`}
                              id={`stylist-${member.id}`}
                            >
                              <h4 className="font-heading text-[0.875rem] text-charcoal font-semibold leading-tight">{member.name}</h4>
                              <p className="text-[0.6rem] text-charcoal-muted font-body mt-0.5 uppercase tracking-wider">{member.specialization}</p>
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

                {/* ===== STEP 2 ===== */}
                {step === 2 && (
                  <div>
                    <h2 className="font-heading text-xl text-charcoal mb-1 font-medium">Select Date & Time</h2>
                    <p className="text-charcoal-muted text-sm mb-5 font-body">Choose your preferred slot</p>
                    <div className="mb-6">
                      <label className="form-label" htmlFor="booking-date">Date</label>
                      <input type="date" id="booking-date" min={today} value={form.date}
                        onChange={(e) => updateForm("date", e.target.value)} className="form-input max-w-xs" />
                    </div>
                    <div>
                      <label className="form-label">Available Times</label>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                        {timeSlots.map((slot) => (
                          <motion.button key={slot} whileTap={{ scale: 0.97 }}
                            onClick={() => updateForm("time", slot)}
                            className={`py-2 px-1 text-[0.75rem] sm:text-[0.8125rem] text-center border rounded-lg transition-all duration-200 font-body ${
                              form.time === slot
                                ? "bg-charcoal text-cream border-charcoal"
                                : "border-beige/30 text-charcoal-muted hover:border-charcoal hover:text-charcoal"
                            }`}
                            id={`time-${slot.replace(/[\s:]/g, "-")}`}
                          >
                            {slot}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ===== STEP 3 ===== */}
                {step === 3 && (
                  <div>
                    <h2 className="font-heading text-xl text-charcoal mb-1 font-medium">Your Details</h2>
                    <p className="text-charcoal-muted text-sm mb-5 font-body">Complete your booking</p>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="form-label" htmlFor="booking-name">Full Name</label>
                          <input type="text" id="booking-name" value={form.name}
                            onChange={(e) => updateForm("name", e.target.value)} placeholder="Your full name" className="form-input" />
                        </div>
                        <div>
                          <label className="form-label" htmlFor="booking-phone">Phone</label>
                          <input type="tel" id="booking-phone" value={form.phone}
                            onChange={(e) => updateForm("phone", e.target.value)} placeholder="+91 98765 43210" className="form-input" />
                        </div>
                      </div>
                      <div>
                        <label className="form-label" htmlFor="booking-email">Email <span className="normal-case text-charcoal-muted">(optional)</span></label>
                        <input type="email" id="booking-email" value={form.email}
                          onChange={(e) => updateForm("email", e.target.value)} placeholder="you@example.com" className="form-input" />
                      </div>
                      <div>
                        <label className="form-label" htmlFor="booking-notes">Special Requests <span className="normal-case text-charcoal-muted">(optional)</span></label>
                        <textarea id="booking-notes" rows={2} value={form.notes}
                          onChange={(e) => updateForm("notes", e.target.value)}
                          placeholder="Any allergies, preferences..." className="form-input resize-none" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Mobile navigation buttons & Simple Summary */}
                <div className="lg:hidden mt-8 space-y-4">
                  {selectedService && step < 3 && (
                    <div className="flex items-center justify-between p-4 bg-cream/50 rounded-xl border border-beige/30">
                      <div>
                        <p className="text-[0.6rem] uppercase tracking-widest text-gold font-bold">Selected Service</p>
                        <p className="text-sm font-semibold text-charcoal truncate max-w-[180px]">{selectedService.name}</p>
                      </div>
                      <p className="text-lg font-bold text-gold">₹{selectedService.price.toLocaleString()}</p>
                    </div>
                  )}
                  
                  <div className="flex justify-between gap-3">
                    {step > 1 ? (
                      <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep(step - 1)} className="btn-luxury-outline flex-1">Back</motion.button>
                    ) : <div className="flex-1 invisible lg:hidden" />}
                    <motion.button
                      whileTap={{ scale: canProceed() ? 0.97 : 1 }}
                      onClick={handleNext}
                      className={`btn-luxury flex-1 whitespace-nowrap ${!canProceed() ? "opacity-35 cursor-not-allowed" : ""}`}
                      id="booking-next"
                    >
                      {step === 3 ? "Confirm Booking" : "Continue"}
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* RIGHT — Summary Sidebar (desktop) */}
              <div className="hidden lg:block">
                <SummaryBox />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BookingPage() {
  return (
    <>
      <Navbar />

      {/* Hero — more breathable */}
      <section className="pt-28 pb-10 lg:pt-32 lg:pb-12 bg-section-alt">
        <div className="max-w-6xl mx-auto px-5 lg:px-10">
          <span className="text-[0.625rem] uppercase tracking-[0.3em] text-gold mb-3 block font-body font-medium">✦ Appointments</span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight mb-2 font-medium">
            Book Your <span className="italic text-gold-dark">Experience</span>
          </h1>
          <p className="text-charcoal-muted text-base font-body">Reserve your preferred treatment, time, and artisan.</p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-10 lg:py-14">
        <Suspense fallback={
          <div className="max-w-6xl mx-auto px-5 lg:px-10 py-16 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-gold border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-charcoal-muted font-body">Loading...</p>
          </div>
        }>
          <BookingForm />
        </Suspense>
      </section>

      <Footer />
    </>
  );
}

