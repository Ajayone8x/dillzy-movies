// ─── Unified Media Types ───────────────────────────────────────────

export type Platform = "hollywood" | "bollywood" | "netflix" | "prime";
export type MediaType = "movie" | "series";

export interface QualityLink {
  qualityLabel: string;
  direct?: string;
  folder?: string;
  zip?: string;
  size?: string;
}

export interface Episode {
  episodeNumber: number;
  title?: string;
  qualities: QualityLink[];
}

export interface Season {
  seasonNumber: number;
  episodes: Episode[];
  zipLinks?: QualityLink[];
}

export interface MediaItem {
  id: string;
  title: string;
  type: MediaType;
  platform: Platform;
  poster: string;
  year?: string;
  description?: string;
  rating?: string;
  categories?: string;
  slug?: string;
  qualities: QualityLink[];
  seasons?: Season[];
}

// ─── Raw API Response Types ────────────────────────────────────────

export interface RawApiResponse {
  success: boolean;
  source: string;
  offset: number;
  limit: number;
  count: number;
  data: RawApiItem[];
}

export interface RawApiItem {
  _id: string;
  record_id: number;
  title: string;
  featured_image: string;
  links?: string | null;
  poster?: string | null;
  categories: string;
  status: string;
  url_slug: string;
  content?: string | null;
  date: string;
  modified_date: string;
  excerpt?: string | null;
  cloudlinks?: string | null;
  source_table?: string;
  contentType?: string;
  powered_by?: string;
  // Series season fields
  season_1?: string | null;
  season_2?: string | null;
  season_3?: string | null;
  season_4?: string | null;
  season_5?: string | null;
  season_6?: string | null;
  season_7?: string | null;
  season_8?: string | null;
  season_9?: string | null;
  season_10?: string | null;
  season_11?: string | null;
  season_12?: string | null;
  season_13?: string | null;
  season_14?: string | null;
  season_15?: string | null;
  season_zip?: string | null;
}

// ─── Filter State ──────────────────────────────────────────────────

export interface FilterState {
  search: string;
  type: "all" | "movie" | "series";
  platform: "all" | Platform;
  quality: string;
  category: string;
}
