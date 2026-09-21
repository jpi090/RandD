import AdminShell from "@/components/AdminShell";
import OverviewCard from "@/components/dashboard/OverviewCard";
import MonthCard from "@/components/dashboard/MonthCard";
import ReviewedRing from "@/components/dashboard/ReviewedRing";
import FeeBar from "@/components/dashboard/FeeBar";
import RecentList from "@/components/dashboard/RecentList";
import { getStats, listApplications } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const stats = getStats();
  const applications = listApplications();
  const recent = applications.slice(0, 5);

  const chips = [
    { label: "Pending review", value: stats.pending },
    { label: "School-based", value: stats.school },
    { label: "External", value: stats.external },
  ];

  return (
    <AdminShell active="/admin/dashboard">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Overview of IT registration applications.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <span
              key={chip.label}
              className="rounded-full bg-surface px-4 py-2 text-xs font-medium text-ink-soft shadow-sm"
            >
              <span className="font-semibold text-ink">{chip.value}</span>{" "}
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OverviewCard
            total={stats.total}
            paidAmount={stats.paidAmount}
            unpaidAmount={stats.unpaidAmount}
          />
        </div>
        <div>
          <MonthCard submissionDates={applications.map((a) => a.createdAt)} />
        </div>

        <div className="flex flex-col gap-6">
          <ReviewedRing reviewed={stats.reviewed} total={stats.total} />
          <FeeBar
            paidAmount={stats.paidAmount}
            target={stats.paidAmount + stats.unpaidAmount}
          />
        </div>
        <div className="lg:col-span-2">
          <RecentList applications={recent} />
        </div>
      </div>
    </AdminShell>
  );
}
