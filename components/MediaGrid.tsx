"use client";

import { motion, AnimatePresence } from "framer-motion";
import MediaCard from "./MediaCard";
import { MediaItem } from "@/lib/types";
import { Frown } from "lucide-react";

interface MediaGridProps {
  items: MediaItem[];
  title?: string;
}

export default function MediaGrid({ items, title }: MediaGridProps) {
  return (
    <section className="w-full">
      {title && (
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-heading text-xl md:text-2xl font-bold mb-5 flex items-center gap-3"
        >
          <span className="w-1 h-6 bg-gradient-to-b from-accent-red to-accent-purple rounded-full" />
          {title}
          <span className="text-sm font-normal text-text-muted ml-1">
            ({items.length})
          </span>
        </motion.h2>
      )}

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <Frown className="w-16 h-16 text-text-muted mb-4" />
          <h3 className="font-heading text-xl font-semibold text-text-secondary mb-2">
            No results found
          </h3>
          <p className="text-text-muted text-sm max-w-md">
            Try adjusting your search or filter criteria to find what you&apos;re
            looking for.
          </p>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <MediaCard key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
