import { formatMoney } from "@/lib/config";

export default function FeeBar({
  paidAmount,
  target,
}: {
  paidAmount: number;
  target: number;
}) {
  const pct = target > 0 ? Math.min(100, Math.round((paidAmount / target) * 100)) : 0;

  return (
    <div className="card flex h-full flex-col justify-between p-6">
      <div>
        <h3 className="text-base font-semibold text-ink">Fees Collected</h3>
        <p className="text-sm text-ink-soft">
          <span className="font-semibold text-ink">{pct}%</span> of registered
          fees collected
        </p>
      </div>

      <div className="mt-6">
        <div className="relative">
          <div
            className="absolute -top-8 flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${pct}%` }}
          >
            <span className="whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-surface">
              {formatMoney(paidAmount)}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-surface-soft">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-accent-yellow to-accent-red"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-ink-soft">
          <span>0</span>
          <span>{formatMoney(target)}</span>
        </div>
      </div>
    </div>
  );
}
