"use client";

import { useState, useMemo } from "react";
import { Topic } from "@/types";
import { mockNews, mockDigest } from "@/lib/mock-data";
import { NewsCard } from "./news-card";
import { TopicFilter } from "./topic-filter";
import { SearchBar } from "./search-bar";
import { MorningOverview } from "./morning-overview";

export function Dashboard() {
  const [selectedTopic, setSelectedTopic] = useState<Topic | "All">("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return mockNews.filter((item) => {
      if (selectedTopic !== "All" && item.topic !== selectedTopic) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.keywords.some((k) => k.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [selectedTopic, search]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
      <MorningOverview
        overview={mockDigest.overview}
        date={mockDigest.digest_date}
      />

      <div className="space-y-3">
        <SearchBar value={search} onChange={setSearch} />
        <TopicFilter selected={selectedTopic} onSelect={setSelectedTopic} />
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            Нет новостей по выбранным фильтрам
          </p>
        ) : (
          filtered.map((item) => <NewsCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}
