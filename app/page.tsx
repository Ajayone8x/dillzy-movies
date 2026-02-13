"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MediaGrid from "@/components/MediaGrid";
import { SkeletonGrid } from "@/components/SkeletonCard";
import { MediaItem, FilterState } from "@/lib/types";
import { getAllMediaClient, getAvailableQualities } from "@/lib/client-api";

export default function HomePage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [qualities, setQualities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    type: "all",
    platform: "all",
    quality: "all",
    category: "all",
  });

  useEffect(() => {
    getAllMediaClient()
      .then((data) => {
        setMedia(data);
        setQualities(getAvailableQualities(data));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredMedia = useMemo(() => {
    let items = [...media];

    if (filters.category !== "all") {
      items = items.filter((item) => {
        switch (filters.category) {
          case "hollywood":
            return item.platform === "hollywood" && item.type === "movie";
          case "hollywood-series":
            return item.platform === "hollywood" && item.type === "series";
          case "bollywood":
            return item.platform === "bollywood";
          case "netflix":
            return item.platform === "netflix";
          case "prime":
            return item.platform === "prime";
          default:
            return item.platform === filters.category;
        }
      });
    }

    if (filters.search) {
      const query = filters.search.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.categories?.toLowerCase().includes(query)
      );
    }

    if (filters.type !== "all") {
      items = items.filter((item) => item.type === filters.type);
    }

    if (filters.platform !== "all") {
      items = items.filter((item) => item.platform === filters.platform);
    }

    if (filters.quality !== "all") {
      items = items.filter((item) =>
        item.qualities.some((q) => q.qualityLabel === filters.quality)
      );
    }

    return items;
  }, [media, filters]);

  const sections = useMemo(() => {
    if (
      filters.category !== "all" ||
      filters.search ||
      filters.type !== "all" ||
      filters.platform !== "all" ||
      filters.quality !== "all"
    ) {
      return null;
    }

    return {
      hollywoodMovies: media.filter(
        (i) => i.platform === "hollywood" && i.type === "movie"
      ),
      hollywoodSeries: media.filter(
        (i) => i.platform === "hollywood" && i.type === "series"
      ),
      bollywoodMovies: media.filter((i) => i.platform === "bollywood"),
      netflix: media.filter((i) => i.platform === "netflix"),
      prime: media.filter((i) => i.platform === "prime"),
    };
  }, [media, filters]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar filters={filters} onFilterChange={setFilters} qualities={[]} />
        <Hero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <SkeletonGrid count={24} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar
        filters={filters}
        onFilterChange={setFilters}
        qualities={qualities}
      />

      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {sections ? (
          <div className="space-y-12">
            {sections.hollywoodMovies.length > 0 && (
              <MediaGrid items={sections.hollywoodMovies} title="Hollywood Movies" />
            )}
            {sections.hollywoodSeries.length > 0 && (
              <MediaGrid items={sections.hollywoodSeries} title="Hollywood Series" />
            )}
            {sections.bollywoodMovies.length > 0 && (
              <MediaGrid items={sections.bollywoodMovies} title="Bollywood" />
            )}
            {sections.netflix.length > 0 && (
              <MediaGrid items={sections.netflix} title="Netflix" />
            )}
            {sections.prime.length > 0 && (
              <MediaGrid items={sections.prime} title="Prime Video" />
            )}
          </div>
        ) : (
          <motion.div
            key="filtered"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <MediaGrid
              items={filteredMedia}
              title={`Results${filters.search ? ` for "${filters.search}"` : ""}`}
            />
          </motion.div>
        )}
      </main>

      <footer className="border-t border-white/5 py-8 text-center">
        <p className="text-text-muted text-sm font-heading">
          Powered by{" "}
          <span className="text-accent-red font-semibold">Dillzy</span> ·
          Premium Entertainment Hub
        </p>
      </footer>
    </div>
  );
}
