"use client";

import { Topic, TOPICS } from "@/types";

interface TopicFilterProps {
  selected: Topic | "All";
  onSelect: (topic: Topic | "All") => void;
}

export function TopicFilter({ selected, onSelect }: TopicFilterProps) {
  const all: (Topic | "All")[] = ["All", ...TOPICS];

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((topic) => (
        <button
          key={topic}
          onClick={() => onSelect(topic)}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
            selected === topic
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {topic}
        </button>
      ))}
    </div>
  );
}
