const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export default function MonthCard({ submissionDates }: { submissionDates: string[] }) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7;

  const submissionDays = new Set(
    submissionDates
      .map((iso) => new Date(iso))
      .filter((d) => d.getFullYear() === year && d.getMonth() === month)
      .map((d) => d.getDate())
  );

  const cells: (number | null)[] = [
    ...Array(leadingBlanks).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const monthLabel = now.toLocaleDateString("en-US", { month: "long" });

  return (
    <div className="card h-full bg-ink p-6 text-surface">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold">New Registrations</h3>
        <span className="rounded-full bg-surface/10 px-3 py-1 text-xs font-medium">
          {monthLabel}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-y-2 text-center text-[11px] text-surface/50">
        {WEEKDAY_LABELS.map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-y-2 text-center text-xs">
        {cells.map((day, i) => {
          if (day === null) return <span key={i} />;
          const isToday = day === today;
          const hasSubmission = submissionDays.has(day);
          return (
            <span key={i} className="flex flex-col items-center gap-1">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  isToday
                    ? "bg-accent-yellow font-semibold text-ink"
                    : "text-surface/80"
                }`}
              >
                {day}
              </span>
              <span
                className={`h-1 w-1 rounded-full ${
                  hasSubmission ? "bg-accent-red" : "bg-transparent"
                }`}
              />
            </span>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-4 text-[11px] text-surface/60">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-yellow" /> Today
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-red" /> New application
        </span>
      </div>
    </div>
  );
}
