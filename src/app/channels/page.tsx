"use client";

import { useState } from "react";
import { BottomNav } from "@/components/bottom-nav";

interface Channel {
  id: string;
  username: string;
  name: string;
  telegram_url: string;
  subscribed?: boolean;
}

const mockChannels: Channel[] = [
  { id: "1", username: "rbc_investments", name: "РБК Инвестиции", telegram_url: "https://t.me/rbc_investments", subscribed: true },
  { id: "2", username: "fin_analyst", name: "Финансовый аналитик", telegram_url: "https://t.me/fin_analyst", subscribed: true },
  { id: "3", username: "cryptonews_ru", name: "CryptoNews", telegram_url: "https://t.me/cryptonews_ru", subscribed: false },
  { id: "4", username: "ai_newsfeed", name: "AI News", telegram_url: "https://t.me/ai_newsfeed", subscribed: true },
  { id: "5", username: "kz_economics", name: "KZ Economics", telegram_url: "https://t.me/kz_economics", subscribed: false },
];

export default function ChannelsPage() {
  const [channels, setChannels] = useState(mockChannels);
  const [newChannel, setNewChannel] = useState("");

  function toggleSubscription(id: string) {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === id ? { ...ch, subscribed: !ch.subscribed } : ch
      )
    );
  }

  function addChannel(e: React.FormEvent) {
    e.preventDefault();
    if (!newChannel.trim()) return;
    const username = newChannel.replace("@", "").replace("https://t.me/", "").trim();
    setChannels((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        username,
        name: username,
        telegram_url: `https://t.me/${username}`,
        subscribed: true,
      },
    ]);
    setNewChannel("");
  }

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <h1 className="text-lg font-bold text-gray-900 sm:text-xl">Каналы</h1>
            <p className="hidden text-sm text-gray-500 sm:block">
              Управляйте подписками на Telegram-каналы
            </p>
          </div>
          <a href="/" className="hidden text-sm text-gray-600 hover:text-gray-900 sm:block">
            ← Дайджест
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 p-4 pb-24 sm:space-y-6 sm:p-6 sm:pb-6">
        <form onSubmit={addChannel} className="flex gap-2">
          <input
            type="text"
            placeholder="@username или ссылка"
            value={newChannel}
            onChange={(e) => setNewChannel(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white active:bg-gray-700 sm:hover:bg-gray-700"
          >
            Добавить
          </button>
        </form>

        <div className="space-y-2">
          {channels.map((ch) => (
            <div
              key={ch.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3.5 sm:p-4"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-gray-900">{ch.name}</p>
                <a
                  href={ch.telegram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600"
                >
                  @{ch.username}
                </a>
              </div>
              <button
                onClick={() => toggleSubscription(ch.id)}
                className={`ml-3 shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  ch.subscribed
                    ? "bg-red-50 text-red-600 active:bg-red-100"
                    : "bg-blue-50 text-blue-600 active:bg-blue-100"
                }`}
              >
                {ch.subscribed ? "Отписаться" : "Подписаться"}
              </button>
            </div>
          ))}
        </div>
      </main>
      <BottomNav active="channels" />
    </>
  );
}
