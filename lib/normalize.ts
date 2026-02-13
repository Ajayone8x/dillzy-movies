import {
  RawApiItem,
  MediaItem,
  MediaType,
  Platform,
  QualityLink,
  Season,
  Episode,
} from "./types";

// ─── Quality Extraction ───────────────────────────────────────────

const QUALITY_REGEX = /\b(2160p\s*4K|2160p|1080p|720p\s*10Bit|720p|480p|360p|4K\s*SDR|4K)\b/i;

function extractQuality(text: string): string {
  const match = text.match(QUALITY_REGEX);
  return match ? match[1].trim() : "";
}

function extractYear(title: string, categories: string): string | undefined {
  // Try title first: "Movie Name (2024)"
  const titleMatch = title.match(/\((\d{4})\)/);
  if (titleMatch) return titleMatch[1];

  // Try categories: "1080p, 2024, 480p"
  const catYears = categories.match(/\b(19\d{2}|20\d{2})\b/g);
  if (catYears && catYears.length > 0) {
    // Return the most recent year
    return catYears.sort().reverse()[0];
  }
  return undefined;
}

function extractSize(text: string): string {
  const match = text.match(/(\d+\.?\d*)\s*(MB|GB|TB)/i);
  return match ? `${match[1]} ${match[2]}` : "";
}

// ─── Determine Media Type ─────────────────────────────────────────

function determineType(item: RawApiItem): MediaType {
  // Check source_table
  if (item.source_table) {
    if (item.source_table.includes("series") || item.source_table === "anime")
      return "series";
    if (item.source_table.includes("movies")) return "movie";
  }
  // Check contentType
  if (item.contentType === "movies") return "movie";

  // Check if has season data
  const seasonKeys = [
    "season_1","season_2","season_3","season_4","season_5",
    "season_6","season_7","season_8","season_9","season_10",
    "season_11","season_12","season_13","season_14","season_15",
  ] as const;
  for (const key of seasonKeys) {
    if (item[key]) return "series";
  }

  // Check categories
  if (item.categories && /series|anime/i.test(item.categories)) return "series";

  // Check if has links field (movie indicator)
  if (item.links) return "movie";

  return "movie";
}

// ─── Parse Movie Links ────────────────────────────────────────────

function parseMovieLinks(linksStr: string): QualityLink[] {
  if (!linksStr || !linksStr.trim()) return [];

  const lines = linksStr.split("\n").filter((l) => l.trim());
  const qualities: QualityLink[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("http")) continue;

    // Find the direct download URL: everything before ", Link" placeholder
    let directUrl = "";
    const linkPlaceholderIdx = trimmed.indexOf(", Link");
    if (linkPlaceholderIdx > 0) {
      directUrl = trimmed.substring(0, linkPlaceholderIdx).trim();
    } else {
      // Fallback: try to get URL before the description/size
      directUrl = trimmed;
    }

    // Extract quality from the full line
    const quality = extractQuality(trimmed);
    if (!quality) continue;

    // Extract size
    const size = extractSize(trimmed);

    // Check for folder/zip links (Link2-Link7 positions with real URLs)
    let folderUrl: string | undefined;
    let zipUrl: string | undefined;

    if (linkPlaceholderIdx > 0) {
      const remainder = trimmed.substring(linkPlaceholderIdx);
      const parts = remainder.split(", ").filter((p) => p.trim());
      for (const part of parts) {
        const p = part.trim();
        if (p.startsWith("http") && p !== directUrl) {
          if (!folderUrl) folderUrl = p;
          else if (!zipUrl) zipUrl = p;
        }
      }
    }

    // Deduplicate by quality label
    const existing = qualities.find((q) => q.qualityLabel === quality);
    if (!existing) {
      qualities.push({
        qualityLabel: quality,
        direct: directUrl,
        folder: folderUrl,
        zip: zipUrl,
        size,
      });
    }
  }

  return qualities;
}

// ─── Parse Series Episodes ────────────────────────────────────────

function parseSeasonField(
  seasonData: string,
  seasonNumber: number
): Season | null {
  if (!seasonData || !seasonData.trim()) return null;

  const episodes: Episode[] = [];

  // Split by "Episode" boundary
  const episodeChunks = seasonData.split(/\nEpisode\s+/i);

  // First chunk is the header/description - skip it
  for (let i = 1; i < episodeChunks.length; i++) {
    const chunk = episodeChunks[i];

    // Extract episode number
    const epNumMatch = chunk.match(/^(\d+)\s*:/);
    if (!epNumMatch) continue;
    const epNumber = parseInt(epNumMatch[1], 10);

    // Get the links portion (after "N :\n")
    const linksStart = chunk.indexOf(":\n");
    if (linksStart < 0) {
      // Try just ":"
      const colonIdx = chunk.indexOf(":");
      if (colonIdx < 0) continue;

      // Might have links on same line after ":"
      const linksStr = chunk.substring(colonIdx + 1).trim();
      if (!linksStr) {
        episodes.push({ episodeNumber: epNumber, qualities: [] });
        continue;
      }
      const qualities = parseEpisodeLinks(linksStr);
      episodes.push({ episodeNumber: epNumber, qualities });
      continue;
    }

    const linksStr = chunk.substring(linksStart + 2).trim();
    const qualities = parseEpisodeLinks(linksStr);
    episodes.push({ episodeNumber: epNumber, qualities });
  }

  if (episodes.length === 0) {
    // Series might have no parsed episodes (just a description with no links)
    return null;
  }

  return { seasonNumber, episodes };
}

function parseEpisodeLinks(linksStr: string): QualityLink[] {
  if (!linksStr) return [];

  // Links for different qualities are separated by " :\n" pattern
  // Each link segment: URL,SIZE,QUALITY
  const segments = linksStr.split(/\s*:\s*\n|\s*:\s*(?=https?:\/\/)/);

  const qualities: QualityLink[] = [];

  for (const seg of segments) {
    const trimmed = seg.trim();
    if (!trimmed || !trimmed.startsWith("http")) continue;

    // Split by comma to get parts
    const parts = trimmed.split(",");

    if (parts.length < 2) continue;

    // Quality is typically the last meaningful part
    let quality = "";
    let size = "";

    // Work backwards from the end
    for (let j = parts.length - 1; j >= 1; j--) {
      const p = parts[j].trim();
      if (!quality && QUALITY_REGEX.test(p)) {
        quality = extractQuality(p);
      } else if (!size && /\d+\.?\d*\s*(MB|GB|TB)/i.test(p)) {
        size = extractSize(p);
      }
    }

    if (!quality) continue;

    // The full line URL (the whole redirect URL) is the direct download
    const directUrl = trimmed.startsWith("http") ? trimmed.split(",")[0].trim() : "";

    // Rebuild the full redirect URL if it starts with the redirect service
    let fullUrl = directUrl;
    if (!fullUrl.includes("quiet-lab") && !fullUrl.includes("pixeldrain") && !fullUrl.includes("vcloud")) {
      fullUrl = trimmed;
    }

    // Avoid duplicates
    const existing = qualities.find((q) => q.qualityLabel === quality);
    if (!existing) {
      qualities.push({
        qualityLabel: quality,
        direct: fullUrl || undefined,
        size,
      });
    } else if (!existing.direct && fullUrl) {
      existing.direct = fullUrl;
    }
  }

  return qualities;
}

// ─── Parse Season Zip Links ───────────────────────────────────────

function parseSeasonZip(
  zipStr: string
): Map<number, QualityLink[]> {
  const result = new Map<number, QualityLink[]>();
  if (!zipStr || !zipStr.trim()) return result;

  // Split by "Season N :" boundaries
  const seasonChunks = zipStr.split(/\nSeason\s+/i);

  for (const chunk of seasonChunks) {
    const trimmed = chunk.trim();
    if (!trimmed) continue;

    // Extract season number
    const numMatch = trimmed.match(/^(\d+)\s*:/);
    if (!numMatch) {
      // Check if the whole string starts with "Season N"
      const altMatch = trimmed.match(/^Season\s+(\d+)\s*:/i);
      if (altMatch) {
        const seasonNum = parseInt(altMatch[1], 10);
        const afterColon = trimmed.substring(trimmed.indexOf(":") + 1).trim();
        const links = parseZipLinks(afterColon);
        if (links.length > 0) result.set(seasonNum, links);
      }
      continue;
    }

    const seasonNum = parseInt(numMatch[1], 10);
    const afterColon = trimmed.substring(trimmed.indexOf(":") + 1).trim();
    const links = parseZipLinks(afterColon);
    if (links.length > 0) result.set(seasonNum, links);
  }

  return result;
}

function parseZipLinks(linksStr: string): QualityLink[] {
  if (!linksStr) return [];

  // Split by " :\n" or " : " for multiple zip links
  const segments = linksStr.split(/\s*:\s*\n|\s*:\s*(?=https?:\/\/)/);
  const qualities: QualityLink[] = [];

  for (const seg of segments) {
    const trimmed = seg.trim();
    if (!trimmed.startsWith("http")) continue;

    const parts = trimmed.split(",");
    const url = parts[0].trim();
    const quality = extractQuality(trimmed);
    const size = extractSize(trimmed);

    if (quality) {
      qualities.push({
        qualityLabel: quality,
        zip: url,
        size,
      });
    }
  }

  return qualities;
}

// ─── Main Normalization Function ──────────────────────────────────

export function normalizeItem(
  item: RawApiItem,
  defaultPlatform: Platform
): MediaItem {
  const mediaType = determineType(item);
  const year = extractYear(item.title, item.categories);
  const poster = item.featured_image || item.poster || "";

  // Determine platform from categories or source table
  let platform = defaultPlatform;
  if (item.categories) {
    const cats = item.categories.toLowerCase();
    if (cats.includes("netflix")) platform = defaultPlatform === "hollywood" || defaultPlatform === "bollywood" ? defaultPlatform : "netflix";
    if (cats.includes("prime") || cats.includes("amazon")) platform = defaultPlatform === "hollywood" || defaultPlatform === "bollywood" ? defaultPlatform : "prime";
  }

  const mediaItem: MediaItem = {
    id: item._id,
    title: item.title,
    type: mediaType,
    platform,
    poster,
    year,
    categories: item.categories,
    slug: item.url_slug,
    description: item.excerpt || undefined,
    qualities: [],
  };

  if (mediaType === "movie" && item.links) {
    // Parse movie links
    mediaItem.qualities = parseMovieLinks(item.links);
  } else if (mediaType === "series") {
    // Parse series seasons
    const seasons: Season[] = [];
    const allQualities: QualityLink[] = [];
    const seasonKeys = [
      "season_1","season_2","season_3","season_4","season_5",
      "season_6","season_7","season_8","season_9","season_10",
      "season_11","season_12","season_13","season_14","season_15",
    ] as const;

    for (let i = 0; i < seasonKeys.length; i++) {
      const key = seasonKeys[i];
      const data = item[key];
      if (data) {
        const season = parseSeasonField(data, i + 1);
        if (season) {
          seasons.push(season);
          // Collect all qualities from episodes
          for (const ep of season.episodes) {
            for (const q of ep.qualities) {
              if (!allQualities.find((aq) => aq.qualityLabel === q.qualityLabel)) {
                allQualities.push({ qualityLabel: q.qualityLabel });
              }
            }
          }
        }
      }
    }

    // Parse season_zip and merge zip links into seasons
    if (item.season_zip) {
      const zipMap = parseSeasonZip(item.season_zip);
      zipMap.forEach((zipLinks, seasonNum) => {
        const season = seasons.find((s) => s.seasonNumber === seasonNum);
        if (season) {
          season.zipLinks = zipLinks;
        } else {
          // Create a season entry for zip-only data
          seasons.push({
            seasonNumber: seasonNum,
            episodes: [],
            zipLinks,
          });
        }

        // Also add zip qualities to global qualities
        for (const zl of zipLinks) {
          if (!allQualities.find((aq) => aq.qualityLabel === zl.qualityLabel)) {
            allQualities.push({ qualityLabel: zl.qualityLabel, zip: zl.zip });
          }
        }
      });
    }

    // Sort seasons by number
    seasons.sort((a, b) => a.seasonNumber - b.seasonNumber);

    mediaItem.seasons = seasons;
    mediaItem.qualities = allQualities;
  }

  return mediaItem;
}

// ─── Batch Normalization ──────────────────────────────────────────

export function normalizeApiResponse(
  items: RawApiItem[],
  platform: Platform
): MediaItem[] {
  return items
    .filter((item) => item.status === "publish")
    .map((item) => normalizeItem(item, platform));
}
