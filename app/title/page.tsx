"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Film,
  Tv,
  Calendar,
  Tag,
  Layers,
  Download,
  Home,
} from "lucide-react";
import { MediaItem } from "@/lib/types";
import { getAllMediaClient } from "@/lib/client-api";
import DownloadSection from "@/components/DownloadSection";
import SeasonAccordion from "@/components/SeasonAccordion";
import { SkeletonGrid } from "@/components/SkeletonCard";

const platformLabels: Record<string, string> = {
  hollywood: "Hollywood",
  bollywood: "Bollywood",
  netflix: "Netflix",
  prime: "Prime Video",
};

const platformColors: Record<string, string> = {
  hollywood: "badge-hollywood",
  bollywood: "badge-bollywood",
  netflix: "badge-netflix",
  prime: "badge-prime",
};

export default function TitlePage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [item, setItem] = useState<MediaItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    getAllMediaClient()
      .then((allMedia) => {
        const found = allMedia.find((m) => m.id === id);
        if (found) {
          setItem(found);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-mesh">
        <div className="max-w-7xl mx-auto px-4 pt-32 pb-8">
          <div className="flex items-center gap-3 mb-8">
            <a
              href="/"
              className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <Home className="w-4 h-4" />
              Home
            </a>
          </div>
          <div className="h-8 shimmer rounded-lg max-w-md mb-8" />
          <SkeletonGrid count={3} />
        </div>
      </div>
    );
  }

  if (notFound || !item) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-6xl text-white mb-4">404</h1>
          <p className="text-text-secondary mb-6">Title not found</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-red hover:bg-accent-redHover text-white font-medium transition-colors"
          >
            <Home className="w-4 h-4" />
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        {item.poster && (
          <img
            src={item.poster}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/80 via-transparent to-bg-primary/80" />

        {/* Top Navigation */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <div className="flex items-center gap-3">
              <a
                href="/"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                <Home className="w-4 h-4" />
                Home
              </a>
              <button
                onClick={() => window.history.back()}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </div>
          </div>
        </div>

        {/* Title Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide text-white ${
                    platformColors[item.platform]
                  }`}
                >
                  {platformLabels[item.platform]}
                </span>

                <span className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-xs font-medium text-white">
                  {item.type === "series" ? (
                    <Tv className="w-3 h-3" />
                  ) : (
                    <Film className="w-3 h-3" />
                  )}
                  {item.type === "series" ? "TV Series" : "Movie"}
                </span>

                {item.year && (
                  <span className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-xs font-medium text-white">
                    <Calendar className="w-3 h-3" />
                    {item.year}
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wider text-white text-glow mb-3">
                {item.title}
              </h1>

              {item.qualities.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.qualities.map((q) => (
                    <span
                      key={q.qualityLabel}
                      className="px-3 py-1 rounded-full bg-accent-red/20 border border-accent-red/30 text-xs font-bold text-accent-red"
                    >
                      {q.qualityLabel}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Poster + Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="rounded-2xl overflow-hidden glass-card glow-red">
              {item.poster ? (
                <img
                  src={item.poster}
                  alt={item.title}
                  className="w-full aspect-[2/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-gradient-to-br from-bg-secondary to-bg-card flex items-center justify-center">
                  <Film className="w-20 h-20 text-text-muted" />
                </div>
              )}
            </div>

            <div className="glass-card rounded-xl p-4 space-y-3">
              <h3 className="font-heading text-sm font-semibold text-text-secondary uppercase tracking-wide">
                Details
              </h3>

              {item.categories && (
                <div className="flex items-start gap-2">
                  <Tag className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
                  <div className="flex flex-wrap gap-1">
                    {item.categories
                      .split(",")
                      .map((cat) => cat.trim())
                      .filter(
                        (cat) =>
                          cat &&
                          !/^\d{3,4}p/.test(cat) &&
                          !/^\d{4}$/.test(cat)
                      )
                      .slice(0, 10)
                      .map((cat, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-white/5 text-xs text-text-muted"
                        >
                          {cat}
                        </span>
                      ))}
                  </div>
                </div>
              )}

              {item.type === "series" && item.seasons && (
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-text-muted" />
                  <span className="text-sm text-text-secondary">
                    {item.seasons.length} Season
                    {item.seasons.length !== 1 ? "s" : ""}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-text-muted" />
                <span className="text-sm text-text-secondary">
                  {item.qualities.length} Quality option
                  {item.qualities.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Downloads */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            {item.type === "movie" && item.qualities.length > 0 && (
              <DownloadSection
                qualities={item.qualities}
                title="Download Links"
              />
            )}

            {item.type === "series" && item.seasons && item.seasons.length > 0 && (
              <SeasonAccordion seasons={item.seasons} />
            )}

            {item.type === "series" &&
              (!item.seasons || item.seasons.length === 0) &&
              item.qualities.length > 0 && (
                <DownloadSection
                  qualities={item.qualities}
                  title="Download Links"
                />
              )}

            {item.qualities.length === 0 &&
              (!item.seasons || item.seasons.length === 0) && (
                <div className="glass-card rounded-xl p-8 text-center">
                  <Download className="w-12 h-12 text-text-muted mx-auto mb-3" />
                  <h3 className="font-heading text-lg font-semibold text-text-secondary mb-1">
                    No Downloads Available
                  </h3>
                  <p className="text-sm text-text-muted">
                    Download links for this title are not available at the
                    moment.
                  </p>
                </div>
              )}
          </motion.div>
        </div>
      </div>

      <footer className="border-t border-white/5 py-8 text-center mt-8">
        <p className="text-text-muted text-sm font-heading">
          Powered by{" "}
          <span className="text-accent-red font-semibold">Dillzy</span> ·
          Premium Entertainment Hub
        </p>
      </footer>
    </div>
  );
}
