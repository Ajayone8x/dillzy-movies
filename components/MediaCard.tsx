"use client";

import { motion } from "framer-motion";
import { Film, Tv, Star } from "lucide-react";
import { MediaItem } from "@/lib/types";

interface MediaCardProps {
  item: MediaItem;
  index: number;
}

const platformColors: Record<string, string> = {
  hollywood: "badge-hollywood",
  bollywood: "badge-bollywood",
  netflix: "badge-netflix",
  prime: "badge-prime",
};

const platformLabels: Record<string, string> = {
  hollywood: "Hollywood",
  bollywood: "Bollywood",
  netflix: "Netflix",
  prime: "Prime Video",
};

export default function MediaCard({ item, index }: MediaCardProps) {
  const handleClick = () => {
    window.open(`/title?id=${item.id}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.6) }}
      whileHover={{ scale: 1.04, y: -4 }}
      onClick={handleClick}
      className="group relative cursor-pointer rounded-xl overflow-hidden bg-bg-card border border-white/5 hover:border-accent-red/30 transition-all duration-500 card-shine glow-red-hover"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        {item.poster ? (
          <img
            src={item.poster}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-bg-secondary to-bg-card flex items-center justify-center">
            <Film className="w-12 h-12 text-text-muted" />
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Platform Badge */}
        <div className="absolute top-2 left-2 z-10">
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide text-white ${
              platformColors[item.platform]
            }`}
          >
            {platformLabels[item.platform]}
          </span>
        </div>

        {/* Type Badge */}
        <div className="absolute top-2 right-2 z-10">
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[10px] font-medium text-text-secondary">
            {item.type === "series" ? (
              <Tv className="w-3 h-3" />
            ) : (
              <Film className="w-3 h-3" />
            )}
            {item.type === "series" ? "Series" : "Movie"}
          </span>
        </div>

        {/* Year Badge */}
        {item.year && (
          <div className="absolute bottom-2 left-2 z-10">
            <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[10px] font-medium text-text-secondary">
              {item.year}
            </span>
          </div>
        )}

        {/* Quality Badges */}
        {item.qualities.length > 0 && (
          <div className="absolute bottom-2 right-2 z-10 flex gap-1 flex-wrap justify-end max-w-[70%]">
            {item.qualities.slice(0, 3).map((q) => (
              <span
                key={q.qualityLabel}
                className="px-1.5 py-0.5 rounded bg-accent-red/80 text-[9px] font-bold text-white"
              >
                {q.qualityLabel}
              </span>
            ))}
            {item.qualities.length > 3 && (
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold text-white">
                +{item.qualities.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-3">
        <h3 className="font-heading text-sm font-semibold text-white truncate group-hover:text-accent-red transition-colors duration-300">
          {item.title}
        </h3>

        {item.description && (
          <p className="text-[11px] text-text-muted truncate mt-0.5">
            {item.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
