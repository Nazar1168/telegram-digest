import { NewsItem, DailyDigest } from "@/types";

export const mockNews: NewsItem[] = [
  {
    id: "1",
    title: "ФРС сохранила ставку на уровне 5.25-5.50%",
    summary:
      "Федеральная резервная система США приняла решение сохранить процентную ставку без изменений. Рынки отреагировали умеренным ростом, S&P 500 прибавил 0.3%.",
    topic: "Investments",
    importance: "High",
    keywords: ["ФРС", "процентная ставка", "S&P 500"],
    channel_name: "РБК Инвестиции",
    channel_username: "rbc_investments",
    original_url: "https://t.me/rbc_investments/12345",
    published_at: new Date(Date.now() - 3600000).toISOString(),
    cluster_id: "cluster-1",
  },
  {
    id: "2",
    title: "Решение ФРС: комментарий аналитиков Goldman Sachs",
    summary:
      "Аналитики Goldman Sachs прогнозируют, что ФРС начнёт снижение ставки в сентябре. Текущее решение полностью совпало с ожиданиями рынка.",
    topic: "Investments",
    importance: "Medium",
    keywords: ["ФРС", "Goldman Sachs", "прогноз"],
    channel_name: "Финансовый аналитик",
    channel_username: "fin_analyst",
    original_url: "https://t.me/fin_analyst/6789",
    published_at: new Date(Date.now() - 7200000).toISOString(),
    cluster_id: "cluster-1",
  },
  {
    id: "3",
    title: "Bitcoin преодолел отметку $70,000",
    summary:
      "Курс биткоина впервые за месяц поднялся выше $70,000. Рост связывают с притоком средств в Bitcoin ETF и ожиданиями снижения ставки ФРС.",
    topic: "Crypto",
    importance: "High",
    keywords: ["Bitcoin", "ETF", "криптовалюта"],
    channel_name: "CryptoNews",
    channel_username: "cryptonews_ru",
    original_url: "https://t.me/cryptonews_ru/9999",
    published_at: new Date(Date.now() - 5400000).toISOString(),
    cluster_id: null,
  },
  {
    id: "4",
    title: "OpenAI представил GPT-5",
    summary:
      "Компания OpenAI анонсировала новую модель GPT-5 с улучшенными возможностями reasoning и мультимодальности. Модель доступна через API.",
    topic: "AI & Technology",
    importance: "High",
    keywords: ["OpenAI", "GPT-5", "AI"],
    channel_name: "AI News",
    channel_username: "ai_newsfeed",
    original_url: "https://t.me/ai_newsfeed/4567",
    published_at: new Date(Date.now() - 10800000).toISOString(),
    cluster_id: null,
  },
  {
    id: "5",
    title: "Казахстан увеличил добычу нефти на 5%",
    summary:
      "По данным Министерства энергетики, Казахстан нарастил добычу нефти на 5% в годовом выражении. Основной рост обеспечило месторождение Тенгиз.",
    topic: "Kazakhstan",
    importance: "Medium",
    keywords: ["Казахстан", "нефть", "Тенгиз"],
    channel_name: "KZ Economics",
    channel_username: "kz_economics",
    original_url: "https://t.me/kz_economics/3456",
    published_at: new Date(Date.now() - 14400000).toISOString(),
    cluster_id: null,
  },
  {
    id: "6",
    title: "ЕС ввёл новый пакет санкций",
    summary:
      "Европейский союз утвердил 14-й пакет санкций, включающий ограничения на импорт СПГ и ужесточение контроля за обходом санкций через третьи страны.",
    topic: "Politics",
    importance: "High",
    keywords: ["ЕС", "санкции", "СПГ"],
    channel_name: "Политика сегодня",
    channel_username: "politics_today",
    original_url: "https://t.me/politics_today/7890",
    published_at: new Date(Date.now() - 18000000).toISOString(),
    cluster_id: null,
  },
  {
    id: "7",
    title: "Нефть Brent опустилась ниже $80 за баррель",
    summary:
      "Цена на нефть Brent снизилась до $79.5 за баррель на фоне роста запасов в США и опасений замедления экономики Китая.",
    topic: "Global Markets",
    importance: "Medium",
    keywords: ["нефть", "Brent", "Китай"],
    channel_name: "Market Watch",
    channel_username: "market_watch_ru",
    original_url: "https://t.me/market_watch_ru/2345",
    published_at: new Date(Date.now() - 21600000).toISOString(),
    cluster_id: null,
  },
  {
    id: "8",
    title: "Тинькофф запускает новый брокерский сервис",
    summary:
      "Тинькофф Инвестиции объявили о запуске нового сервиса для квалифицированных инвесторов с расширенным доступом к зарубежным рынкам.",
    topic: "Business",
    importance: "Low",
    keywords: ["Тинькофф", "брокер", "инвестиции"],
    channel_name: "Бизнес Online",
    channel_username: "business_online",
    original_url: "https://t.me/business_online/5678",
    published_at: new Date(Date.now() - 25200000).toISOString(),
    cluster_id: null,
  },
  {
    id: "9",
    title: "ВВП Казахстана вырос на 5.1% в первом полугодии",
    summary:
      "Экономика Казахстана показала рост на 5.1% за первое полугодие. Основными драйверами стали сектор услуг и строительная отрасль.",
    topic: "Economy",
    importance: "Medium",
    keywords: ["ВВП", "Казахстан", "экономический рост"],
    channel_name: "KZ Economics",
    channel_username: "kz_economics",
    original_url: "https://t.me/kz_economics/3457",
    published_at: new Date(Date.now() - 28800000).toISOString(),
    cluster_id: null,
  },
  {
    id: "10",
    title: "Apple представила Apple Intelligence",
    summary:
      "На WWDC Apple анонсировала набор AI-функций Apple Intelligence, интегрированных в iOS 18, iPadOS 18 и macOS. Партнёром выступает OpenAI.",
    topic: "AI & Technology",
    importance: "Medium",
    keywords: ["Apple", "AI", "WWDC"],
    channel_name: "Tech Today",
    channel_username: "tech_today_ru",
    original_url: "https://t.me/tech_today_ru/8901",
    published_at: new Date(Date.now() - 32400000).toISOString(),
    cluster_id: null,
  },
];

export const mockDigest: DailyDigest = {
  id: "digest-1",
  user_id: "user-1",
  digest_date: new Date().toISOString().split("T")[0],
  overview: `🔑 **Главное за сегодня:**

**Рынки и инвестиции:** ФРС сохранила ставку на прежнем уровне 5.25-5.50%. Аналитики Goldman Sachs ожидают первое снижение в сентябре. Bitcoin вырос выше $70,000 на фоне притока в ETF.

**Геополитика:** ЕС утвердил 14-й пакет санкций с новыми ограничениями на импорт СПГ.

**Технологии:** OpenAI представил GPT-5 с улучшенными возможностями, Apple анонсировала Apple Intelligence на WWDC.

**Казахстан:** ВВП вырос на 5.1% за полугодие, добыча нефти увеличилась на 5% благодаря месторождению Тенгиз.

**Сырьё:** Нефть Brent опустилась ниже $80 на фоне роста запасов в США.`,
  created_at: new Date().toISOString(),
};
