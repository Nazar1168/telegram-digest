import { Dashboard } from "@/components/dashboard";
import { BottomNav } from "@/components/bottom-nav";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <h1 className="text-lg font-bold text-gray-900 sm:text-xl">
              TM Digest
            </h1>
            <p className="hidden text-sm text-gray-500 sm:block">
              AI-сводка ваших Telegram-каналов
            </p>
          </div>
          <nav className="hidden items-center gap-3 sm:flex">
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
      <main className="flex-1 bg-gray-50 pb-20 sm:pb-6">
        <Dashboard />
      </main>
      <BottomNav active="home" />
    </>
  );
}
