import { formatMoney } from "@/lib/config";

export default function OverviewCard({
  total,
  paidAmount,
  unpaidAmount,
}: {
  total: number;
  paidAmount: number;
  unpaidAmount: number;
}) {
  return (
    <div className="card relative h-full overflow-hidden p-6">
      <h3 className="text-base font-semibold text-ink">Registrations Overview</h3>
      <p className="text-sm text-ink-soft">Fees collected so far</p>

      <div className="relative mt-6 flex h-56 items-center justify-center">
        <div className="absolute h-44 w-44 rounded-full bg-accent-yellow/50 blur-2xl" />
        <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/3 translate-y-6 rounded-full bg-accent-red/45 blur-2xl" />

        <div className="absolute left-4 top-2 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-ink text-center text-surface shadow-lg">
          <span className="text-base font-bold leading-none">{total}</span>
          <span className="mt-1 text-[9px] leading-none text-surface/70">
            Total
          </span>
        </div>

        <div className="relative flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold text-ink">
            {formatMoney(paidAmount)}
          </span>
          <span className="text-xs text-ink-soft">collected</span>
        </div>
        <div className="absolute bottom-2 right-8 flex flex-col items-center rounded-full bg-surface/70 px-3 py-2 text-center backdrop-blur">
          <span className="text-sm font-bold text-ink">
            {formatMoney(unpaidAmount)}
          </span>
          <span className="text-[10px] text-ink-soft">outstanding</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-ink-soft">
        <Legend swatch="bg-accent-yellow" label="Fees paid" />
        <Legend swatch="bg-accent-red" label="Fees outstanding" />
        <Legend swatch="bg-ink" label="Total applications" />
      </div>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 rounded-full ${swatch}`} />
      {label}
    </span>
  );
}
