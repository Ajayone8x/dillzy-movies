"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Layers, PlayCircle, FileArchive } from "lucide-react";
import { Season } from "@/lib/types";
import DownloadSection from "./DownloadSection";

interface SeasonAccordionProps {
  seasons: Season[];
}

export default function SeasonAccordion({ seasons }: SeasonAccordionProps) {
  const [openSeason, setOpenSeason] = useState<number | null>(
    seasons.length > 0 ? seasons[0].seasonNumber : null
  );
  const [openEpisode, setOpenEpisode] = useState<string | null>(null);

  const toggleSeason = (num: number) => {
    setOpenSeason(openSeason === num ? null : num);
    setOpenEpisode(null);
  };

  const toggleEpisode = (key: string) => {
    setOpenEpisode(openEpisode === key ? null : key);
  };

  if (!seasons || seasons.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="font-heading text-lg font-semibold text-white flex items-center gap-2 mb-4">
        <Layers className="w-5 h-5 text-accent-purple" />
        Seasons & Episodes
      </h3>

      {seasons.map((season) => (
        <motion.div
          key={season.seasonNumber}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-xl overflow-hidden"
        >
          {/* Season Header */}
          <button
            onClick={() => toggleSeason(season.seasonNumber)}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-red to-accent-purple flex items-center justify-center text-sm font-bold">
                S{season.seasonNumber}
              </span>
              <div className="text-left">
                <h4 className="font-heading font-semibold text-white">
                  Season {season.seasonNumber}
                </h4>
                <p className="text-xs text-text-muted">
                  {season.episodes.length} Episode
                  {season.episodes.length !== 1 ? "s" : ""}
                  {season.zipLinks && season.zipLinks.length > 0
                    ? " · ZIP available"
                    : ""}
                </p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: openSeason === season.seasonNumber ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-text-muted" />
            </motion.div>
          </button>

          {/* Season Content */}
          <AnimatePresence>
            {openSeason === season.seasonNumber && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="accordion-content"
              >
                <div className="px-4 pb-4 space-y-2">
                  {/* Season ZIP Downloads */}
                  {season.zipLinks && season.zipLinks.length > 0 && (
                    <div className="mb-4 p-3 rounded-lg bg-accent-purple/5 border border-accent-purple/10">
                      <div className="flex items-center gap-2 mb-2">
                        <FileArchive className="w-4 h-4 text-accent-purple" />
                        <span className="text-sm font-medium text-accent-purple">
                          Full Season ZIP Downloads
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {season.zipLinks.map((zl, i) => (
                          <a
                            key={i}
                            href={zl.zip || zl.direct || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="download-btn flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-accent-purple to-violet-700 text-white text-xs font-medium hover:shadow-lg transition-all"
                          >
                            <FileArchive className="w-3 h-3" />
                            {zl.qualityLabel}
                            {zl.size ? ` (${zl.size})` : ""}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Episodes */}
                  {season.episodes.map((episode) => {
                    const epKey = `s${season.seasonNumber}e${episode.episodeNumber}`;
                    const isOpen = openEpisode === epKey;

                    return (
                      <div
                        key={epKey}
                        className="rounded-lg bg-bg-secondary/50 border border-white/5 overflow-hidden"
                      >
                        {/* Episode Header */}
                        <button
                          onClick={() => toggleEpisode(epKey)}
                          className="w-full flex items-center justify-between p-3 hover:bg-white/5 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <PlayCircle className="w-4 h-4 text-accent-red shrink-0" />
                            <div className="text-left">
                              <span className="text-sm font-medium text-white">
                                Episode {episode.episodeNumber}
                              </span>
                              {episode.title && (
                                <span className="text-xs text-text-muted ml-2">
                                  — {episode.title}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {/* Quality badges */}
                            <div className="hidden sm:flex gap-1">
                              {episode.qualities.slice(0, 3).map((q) => (
                                <span
                                  key={q.qualityLabel}
                                  className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] font-medium text-text-muted"
                                >
                                  {q.qualityLabel}
                                </span>
                              ))}
                            </div>
                            <motion.div
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <ChevronDown className="w-4 h-4 text-text-muted" />
                            </motion.div>
                          </div>
                        </button>

                        {/* Episode Downloads */}
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="accordion-content"
                            >
                              <div className="px-3 pb-3">
                                <DownloadSection
                                  qualities={episode.qualities}
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
