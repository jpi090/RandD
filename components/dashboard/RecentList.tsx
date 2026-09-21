import Link from "next/link";
import type { Application } from "@/lib/db";
import Badge from "@/components/Badge";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function RecentList({
  applications,
}: {
  applications: Application[];
}) {
  return (
    <div className="card flex h-full flex-col p-6">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-base font-semibold text-ink">Recent Applications</h3>
        <Link
          href="/admin/applications"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm text-surface hover:opacity-90"
          aria-label="View all applications"
        >
          +
        </Link>
      </div>

      <div className="flex-1 divide-y divide-black/5">
        {applications.map((app) => (
          <Link
            key={app.id}
            href={`/admin/applications/${app.id}`}
            className="flex items-center gap-3 py-3 first:pt-1"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-soft text-xs font-semibold text-ink">
              {initials(app.fullName)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink">
                {app.fullName}
              </span>
              <span className="block truncate text-xs text-ink-soft">
                {app.institution}
              </span>
            </span>
            <span className="flex shrink-0 gap-1.5">
              <Badge value={app.mode} />
              <Badge value={app.status} />
            </span>
          </Link>
        ))}
        {applications.length === 0 && (
          <p className="py-6 text-center text-sm text-ink-soft">
            No applications yet.
          </p>
        )}
      </div>
    </div>
  );
}
