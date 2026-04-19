"use client";

import { motion } from "framer-motion";

interface LoadingSkeletonProps {
  type?: "card" | "text" | "image" | "service";
  count?: number;
}

export default function LoadingSkeleton({
  type = "card",
  count = 3,
}: LoadingSkeletonProps) {
  if (type === "service") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: count }, (_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card-bg border border-card-border overflow-hidden"
          >
            <div className="skeleton h-52 w-full" />
            <div className="p-6 space-y-3">
              <div className="flex justify-between">
                <div className="skeleton h-5 w-2/3" />
                <div className="skeleton h-5 w-16" />
              </div>
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-3/4" />
              <div className="pt-4 border-t border-beige/50">
                <div className="skeleton h-3 w-20" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (type === "text") {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            className={`skeleton h-4 ${i === count - 1 ? "w-2/3" : "w-full"}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="space-y-4">
          <div className="skeleton h-48 w-full" />
          <div className="skeleton h-4 w-3/4" />
          <div className="skeleton h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
