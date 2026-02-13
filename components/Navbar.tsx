"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Film,
  Tv,
  Filter,
  X,
  ChevronDown,
  Clapperboard,
} from "lucide-react";
import { FilterState } from "@/lib/types";

interface NavbarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  qualities: string[];
}

const CATEGORIES = [
  { value: "all", label: "All", icon: Clapperboard },
  { value: "hollywood", label: "Hollywood" },
  { value: "bollywood", label: "Bollywood" },
  { value: "netflix", label: "Netflix" },
  { value: "prime", label: "Prime Video" },
];

export default function Navbar({
  filters,
  onFilterChange,
  qualities,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (showSearch && searchRef.current) {
      searchRef.current.focus();
    }
  }, [showSearch]);

  const updateFilter = (key: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-2xl shadow-black/30" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-red to-accent-purple flex items-center justify-center">
              <Film className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-2xl tracking-wider bg-gradient-to-r from-white to-text-secondary bg-clip-text text-transparent">
              DILLZY
            </span>
          </div>

          {/* Desktop Category Tabs */}
          <div className="hidden lg:flex items-center gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => updateFilter("category", cat.value)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filters.category === cat.value
                    ? "tab-active"
                    : "tab-inactive"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <AnimatePresence>
              {showSearch && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 250, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      ref={searchRef}
                      type="text"
                      placeholder="Search movies & series..."
                      value={filters.search}
                      onChange={(e) => updateFilter("search", e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-full bg-bg-secondary/80 border border-white/10 text-sm text-white placeholder-text-muted focus:border-accent-red/50 transition-colors"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 rounded-full hover:bg-white/5 transition-colors"
            >
              {showSearch ? (
                <X className="w-5 h-5" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-full transition-colors ${
                showFilters ? "bg-accent-red/20 text-accent-red" : "hover:bg-white/5"
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Category Tabs */}
        <div className="lg:hidden overflow-x-auto hide-scrollbar pb-2">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => updateFilter("category", cat.value)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                  filters.category === cat.value
                    ? "tab-active"
                    : "tab-inactive"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Dropdown */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-3 py-3 border-t border-white/5">
                {/* Type Filter */}
                <div className="relative">
                  <select
                    value={filters.type}
                    onChange={(e) => updateFilter("type", e.target.value)}
                    className="appearance-none bg-bg-secondary/80 border border-white/10 rounded-lg px-4 py-2 pr-8 text-sm text-white cursor-pointer hover:border-accent-red/30 transition-colors"
                  >
                    <option value="all">All Types</option>
                    <option value="movie">Movies Only</option>
                    <option value="series">Series Only</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                </div>

                {/* Platform Filter */}
                <div className="relative">
                  <select
                    value={filters.platform}
                    onChange={(e) => updateFilter("platform", e.target.value)}
                    className="appearance-none bg-bg-secondary/80 border border-white/10 rounded-lg px-4 py-2 pr-8 text-sm text-white cursor-pointer hover:border-accent-red/30 transition-colors"
                  >
                    <option value="all">All Platforms</option>
                    <option value="hollywood">Hollywood</option>
                    <option value="bollywood">Bollywood</option>
                    <option value="netflix">Netflix</option>
                    <option value="prime">Prime Video</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                </div>

                {/* Quality Filter */}
                <div className="relative">
                  <select
                    value={filters.quality}
                    onChange={(e) => updateFilter("quality", e.target.value)}
                    className="appearance-none bg-bg-secondary/80 border border-white/10 rounded-lg px-4 py-2 pr-8 text-sm text-white cursor-pointer hover:border-accent-red/30 transition-colors"
                  >
                    <option value="all">All Qualities</option>
                    {qualities.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                </div>

                {/* Clear Filters */}
                {(filters.type !== "all" ||
                  filters.platform !== "all" ||
                  filters.quality !== "all" ||
                  filters.search) && (
                  <button
                    onClick={() =>
                      onFilterChange({
                        search: "",
                        type: "all",
                        platform: "all",
                        quality: "all",
                        category: filters.category,
                      })
                    }
                    className="flex items-center gap-1 px-3 py-2 rounded-lg bg-accent-red/10 text-accent-red text-sm hover:bg-accent-red/20 transition-colors"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
