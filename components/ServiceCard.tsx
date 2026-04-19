"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -4 }}
      className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden cursor-pointer transition-shadow duration-500 hover:shadow-lg"
    >
      <Link href={`/booking?service=${service.id}`} className="block h-full">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={service.image}
            alt={service.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {service.popular && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-gold text-charcoal text-[0.6875rem] uppercase tracking-[0.14em] font-bold rounded-lg font-body">
              Popular
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-heading text-xl text-charcoal leading-tight font-semibold">
              {service.name}
            </h3>
            <span className="text-gold font-bold text-lg whitespace-nowrap font-body">
              ₹{service.price.toLocaleString()}
            </span>
          </div>
          <p className="text-charcoal-muted text-sm leading-relaxed mb-4 line-clamp-2 font-body">
            {service.description}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-beige">
            <span className="text-[0.75rem] text-charcoal-muted uppercase tracking-wider font-medium font-body">
              {service.duration}
            </span>
            <span className="text-[0.75rem] text-gold uppercase tracking-widest font-bold opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 font-body">
              Book Now →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}


