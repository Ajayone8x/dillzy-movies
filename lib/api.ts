import { RawApiResponse, MediaItem, Platform } from "./types";
import { normalizeApiResponse } from "./normalize";

const BASE_URL = "https://dillzy-movie.cricketstream745.workers.dev";

const ENDPOINTS: { path: string; platform: Platform }[] = [
  { path: "/hollywood/movies", platform: "hollywood" },
  { path: "/hollywood/series", platform: "hollywood" },
  { path: "/bollywood/movies", platform: "bollywood" },
  { path: "/platform/netflix", platform: "netflix" },
  { path: "/platform/prime", platform: "prime" },
];

async function fetchEndpoint(
  path: string,
  platform: Platform
): Promise<MediaItem[]> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      console.error(`Failed to fetch ${path}: ${res.status}`);
      return [];
    }

    const data: RawApiResponse = await res.json();

    if (!data.success || !Array.isArray(data.data)) {
      console.error(`Invalid response from ${path}`);
      return [];
    }

    return normalizeApiResponse(data.data, platform);
  } catch (error) {
    console.error(`Error fetching ${path}:`, error);
    return [];
  }
}

// ─── Fetch All Media ──────────────────────────────────────────────

export async function getAllMedia(): Promise<MediaItem[]> {
  const results = await Promise.allSettled(
    ENDPOINTS.map((ep) => fetchEndpoint(ep.path, ep.platform))
  );

  const allMedia: MediaItem[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      allMedia.push(...result.value);
    }
  }

  return allMedia;
}

// ─── Fetch Single Item ────────────────────────────────────────────

export async function getMediaById(
  id: string
): Promise<MediaItem | undefined> {
  const allMedia = await getAllMedia();
  return allMedia.find((item) => item.id === id);
}

// ─── Fetch By Category ────────────────────────────────────────────

export async function getMediaByPlatform(
  platform: Platform
): Promise<MediaItem[]> {
  const allMedia = await getAllMedia();
  return allMedia.filter((item) => item.platform === platform);
}

// ─── Get Available Qualities ──────────────────────────────────────

export function getAvailableQualities(items: MediaItem[]): string[] {
  const qualities = new Set<string>();
  for (const item of items) {
    for (const q of item.qualities) {
      qualities.add(q.qualityLabel);
    }
  }
  return Array.from(qualities).sort((a, b) => {
    const order: Record<string, number> = {
      "480p": 1,
      "720p": 2,
      "720p 10Bit": 3,
      "1080p": 4,
      "1080p 10Bit": 5,
      "2160p": 6,
      "2160p 4K": 7,
      "4K": 8,
      "4K SDR": 9,
    };
    return (order[a] || 99) - (order[b] || 99);
  });
}
