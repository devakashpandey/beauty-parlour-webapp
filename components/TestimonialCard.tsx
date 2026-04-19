"use client";

import { motion } from "framer-motion";
import { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({
  testimonial,
  index,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="glass-card p-6 lg:p-8 flex flex-col h-full"
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`text-xs ${
              i < testimonial.rating ? "star-filled" : "star-empty"
            }`}
          >
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-charcoal/75 text-[0.875rem] leading-relaxed flex-1 italic font-body">
        &ldquo;{testimonial.comment}&rdquo;
      </p>

      {/* Author */}
      <div className="mt-5 pt-4 border-t border-beige/40">
        <p className="font-heading text-base text-charcoal font-medium">
          {testimonial.name}
        </p>
        <p className="text-[0.6875rem] text-charcoal-muted uppercase tracking-wider mt-0.5 font-body">
          {testimonial.service}
        </p>
      </div>
    </motion.div>
  );
}
