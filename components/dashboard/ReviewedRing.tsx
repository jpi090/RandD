export default function ReviewedRing({
  reviewed,
  total,
}: {
  reviewed: number;
  total: number;
}) {
  const pct = total > 0 ? Math.min(100, Math.round((reviewed / total) * 100)) : 0;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="card flex h-full flex-col p-6">
      <h3 className="text-base font-semibold text-ink">Applications Reviewed</h3>
      <p className="text-sm text-ink-soft">Approved or rejected</p>

      <div className="mt-4 flex flex-1 items-center justify-center">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <defs>
              <linearGradient id="reviewedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-accent-yellow)" />
                <stop offset="100%" stopColor="var(--color-accent-red)" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="var(--color-surface-soft)"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="url(#reviewedGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-ink">{pct}%</span>
            <span className="text-[11px] text-ink-soft">
              {reviewed}/{total}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
