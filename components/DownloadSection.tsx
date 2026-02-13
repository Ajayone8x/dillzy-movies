"use client";

import { motion } from "framer-motion";
import { Download, FolderOpen, FileArchive, ExternalLink } from "lucide-react";
import { QualityLink } from "@/lib/types";

interface DownloadSectionProps {
  qualities: QualityLink[];
  title?: string;
}

const qualityColors: Record<string, string> = {
  "480p": "from-yellow-600 to-orange-600",
  "720p": "from-blue-600 to-cyan-600",
  "720p 10Bit": "from-blue-500 to-teal-500",
  "1080p": "from-green-600 to-emerald-600",
  "1080p 10Bit": "from-green-500 to-lime-500",
  "2160p": "from-purple-600 to-pink-600",
  "2160p 4K": "from-purple-600 to-pink-600",
  "4K": "from-purple-600 to-pink-600",
  "4K SDR": "from-purple-600 to-pink-600",
};

export default function DownloadSection({
  qualities,
  title,
}: DownloadSectionProps) {
  if (!qualities || qualities.length === 0) return null;

  return (
    <div className="space-y-4">
      {title && (
        <h3 className="font-heading text-lg font-semibold text-white flex items-center gap-2">
          <Download className="w-5 h-5 text-accent-red" />
          {title}
        </h3>
      )}

      <div className="space-y-3">
        {qualities.map((quality, idx) => {
          const hasAnyLink = quality.direct || quality.folder || quality.zip;
          if (!hasAnyLink) return null;

          const gradient =
            qualityColors[quality.qualityLabel] || "from-gray-600 to-gray-700";

          return (
            <motion.div
              key={`${quality.qualityLabel}-${idx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card rounded-xl p-4"
            >
              {/* Quality Label */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-lg bg-gradient-to-r ${gradient} text-sm font-bold text-white`}
                  >
                    {quality.qualityLabel}
                  </span>
                  {quality.size && (
                    <span className="text-xs text-text-muted">
                      {quality.size}
                    </span>
                  )}
                </div>
              </div>

              {/* Download Buttons */}
              <div className="flex flex-wrap gap-2">
                {quality.direct && (
                  <a
                    href={quality.direct}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-btn flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-accent-red to-rose-700 text-white text-sm font-medium hover:shadow-lg hover:shadow-accent-red/20 transition-all duration-300"
                  >
                    <Download className="w-4 h-4" />
                    Direct Download
                  </a>
                )}

                {quality.folder && (
                  <a
                    href={quality.folder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-btn flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-accent-indigo to-blue-700 text-white text-sm font-medium hover:shadow-lg hover:shadow-accent-indigo/20 transition-all duration-300"
                  >
                    <FolderOpen className="w-4 h-4" />
                    Folder Link
                  </a>
                )}

                {quality.zip && (
                  <a
                    href={quality.zip}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-btn flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-accent-purple to-violet-700 text-white text-sm font-medium hover:shadow-lg hover:shadow-accent-purple/20 transition-all duration-300"
                  >
                    <FileArchive className="w-4 h-4" />
                    ZIP Download
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
