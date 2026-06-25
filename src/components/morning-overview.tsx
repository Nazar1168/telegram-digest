"use client";

interface MorningOverviewProps {
  overview: string;
  date: string;
}

export function MorningOverview({ overview, date }: MorningOverviewProps) {
  const lines = overview.split("\n").filter(Boolean);

  return (
    <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-2xl">📊</span>
        <h2 className="text-xl font-bold text-gray-900">Утренний дайджест</h2>
        <span className="ml-auto text-sm text-gray-500">{date}</span>
      </div>
      <div className="space-y-1 text-sm leading-relaxed text-gray-700">
        {lines.map((line, i) => {
          const bold = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
          return (
            <p key={i} dangerouslySetInnerHTML={{ __html: bold }} />
          );
        })}
      </div>
    </div>
  );
}
