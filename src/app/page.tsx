import { Dashboard } from "@/components/dashboard";

export default function Home() {
  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Telegram Morning Digest
            </h1>
            <p className="text-sm text-gray-500">
              AI-сводка ваших Telegram-каналов
            </p>
          </div>
          <nav className="flex items-center gap-3">
            <a
              href="/channels"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Каналы
            </a>
            <a
              href="/login"
              className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
            >
              Войти
            </a>
          </nav>
        </div>
      </header>
      <main className="flex-1 bg-gray-50">
        <Dashboard />
      </main>
    </>
  );
}
