export type SentimentClass = 'positive' | 'neutral' | 'negative';

export type SocialPlatform =
  | 'Reddit'
  | 'YouTube'
  | 'X (Twitter)'
  | 'TikTok'
  | 'Instagram';

export interface PlatformBreakdown {
  name: SocialPlatform;
  count: number;
  pos: number;
  neu: number;
  neg: number;
}

export interface SocialReview {
  id: string;
  platform: SocialPlatform;
  sentiment: SentimentClass;
  cleaned: string;
  raw: string;
  removedItems: string[];
}

export interface ProductSentimentData {
  name: string;
  raw: number;
  removed: number;
  pos: number;
  neu: number;
  neg: number;
  praise: string;
  complaint: string;
  platforms: PlatformBreakdown[];
  reviews: SocialReview[];
  isCustom?: boolean;
}

export interface ComputedMetrics {
  cleaned: number;
  posCount: number;
  neuCount: number;
  negCount: number;
  net: number;
  netFormatted: string;
  verdict: string;
}
