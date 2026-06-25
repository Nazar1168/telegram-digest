import { NextResponse } from "next/server";

const mockChannels = [
  { id: "1", username: "rbc_investments", name: "РБК Инвестиции", telegram_url: "https://t.me/rbc_investments", created_at: new Date().toISOString() },
  { id: "2", username: "fin_analyst", name: "Финансовый аналитик", telegram_url: "https://t.me/fin_analyst", created_at: new Date().toISOString() },
  { id: "3", username: "cryptonews_ru", name: "CryptoNews", telegram_url: "https://t.me/cryptonews_ru", created_at: new Date().toISOString() },
  { id: "4", username: "ai_newsfeed", name: "AI News", telegram_url: "https://t.me/ai_newsfeed", created_at: new Date().toISOString() },
  { id: "5", username: "kz_economics", name: "KZ Economics", telegram_url: "https://t.me/kz_economics", created_at: new Date().toISOString() },
];

export async function GET() {
  return NextResponse.json(mockChannels);
}

export async function POST(request: Request) {
  const { username } = await request.json();
  if (!username) {
    return NextResponse.json({ error: "Username обязателен" }, { status: 400 });
  }
  return NextResponse.json({
    id: crypto.randomUUID(),
    username: username.replace("@", "").replace("https://t.me/", ""),
    name: username,
    telegram_url: `https://t.me/${username.replace("@", "")}`,
    created_at: new Date().toISOString(),
  }, { status: 201 });
}
