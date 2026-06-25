"use client";

import { NewsItem } from "@/types";

const importanceColors: Record<string, string> = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-green-100 text-green-800",
};

const topicColors: Record<string, string> = {
  Investments: "bg-blue-100 text-blue-800",
  Economy: "bg-indigo-100 text-indigo-800",
  Politics: "bg-purple-100 text-purple-800",
  "AI & Technology": "bg-cyan-100 text-cyan-800",
  Kazakhstan: "bg-emerald-100 text-emerald-800",
  "Global Markets": "bg-orange-100 text-orange-800",
  Crypto: "bg-amber-100 text-amber-800",
  Business: "bg-teal-100 text-teal-800",
  Other: "bg-gray-100 text-gray-800",
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}м назад`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}ч назад`;
  return `${Math.floor(hours / 24)}д назад`;
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${topicColors[item.topic] || topicColors.Other}`}
        >
          {item.topic}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${importanceColors[item.importance]}`}
        >
          {item.importance}
        </span>
        {item.cluster_id && (
          <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-800">
            Сюжет
          </span>
        )}
      </div>

      <h3 className="mb-1 text-lg font-semibold text-gray-900">{item.title}</h3>
      <p className="mb-3 text-sm leading-relaxed text-gray-600">{item.summary}</p>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-700">@{item.channel_username}</span>
          <span>{timeAgo(item.published_at)}</span>
        </div>
        <a
          href={item.original_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Открыть в Telegram →
        </a>
      </div>

      {item.keywords.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {item.keywords.map((kw) => (
            <span
              key={kw}
              className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-500"
            >
              {kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
