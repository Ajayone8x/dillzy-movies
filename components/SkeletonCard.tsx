"use client";

import { motion } from "framer-motion";

export default function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-xl overflow-hidden bg-bg-card border border-white/5"
    >
      {/* Poster skeleton */}
      <div className="aspect-[2/3] shimmer" />

      {/* Content skeleton */}
      <div className="p-3 space-y-2">
        {/* Title */}
        <div className="h-4 shimmer rounded-md w-3/4" />

        {/* Meta row */}
        <div className="flex items-center gap-2">
          <div className="h-3 shimmer rounded-md w-12" />
          <div className="h-3 shimmer rounded-md w-16" />
        </div>

        {/* Quality badges */}
        <div className="flex gap-1">
          <div className="h-5 shimmer rounded-full w-10" />
          <div className="h-5 shimmer rounded-full w-10" />
          <div className="h-5 shimmer rounded-full w-10" />
        </div>
      </div>
    </motion.div>
  );
}

export function SkeletonGrid({ count = 20 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
