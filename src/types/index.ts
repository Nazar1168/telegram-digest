export interface Channel {
  id: string;
  username: string;
  name: string;
  telegram_url: string;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  channel_id: string;
  created_at: string;
  channel?: Channel;
}

export interface Message {
  id: string;
  channel_id: string;
  telegram_message_id: string;
  text: string;
  original_url: string;
  published_at: string;
  created_at: string;
}

export type Topic =
  | "Investments"
  | "Economy"
  | "Politics"
  | "AI & Technology"
  | "Kazakhstan"
  | "Global Markets"
  | "Crypto"
  | "Business"
  | "Other";

export type Importance = "High" | "Medium" | "Low";

export interface Summary {
  id: string;
  message_id: string;
  title: string;
  summary: string;
  topic: Topic;
  importance: Importance;
  keywords: string[];
  cluster_id: string | null;
  created_at: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  topic: Topic;
  importance: Importance;
  keywords: string[];
  channel_name: string;
  channel_username: string;
  original_url: string;
  published_at: string;
  cluster_id: string | null;
}

export interface DailyDigest {
  id: string;
  user_id: string;
  digest_date: string;
  overview: string;
  created_at: string;
}

export const TOPICS: Topic[] = [
  "Investments",
  "Economy",
  "Politics",
  "AI & Technology",
  "Kazakhstan",
  "Global Markets",
  "Crypto",
  "Business",
  "Other",
];
