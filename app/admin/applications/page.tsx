import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import Badge from "@/components/Badge";
import { listApplications } from "@/lib/db";
import { formatMoney } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; status?: string; payment?: string; q?: string }>;
}) {
  const params = await searchParams;
  let applications = listApplications();

  if (params.mode) {
    applications = applications.filter((a) => a.mode === params.mode);
  }
  if (params.status) {
    applications = applications.filter((a) => a.status === params.status);
  }
  if (params.payment) {
    applications = applications.filter((a) => a.paymentStatus === params.payment);
  }
  if (params.q) {
    const q = params.q.toLowerCase();
    applications = applications.filter(
      (a) =>
        a.fullName.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.institution.toLowerCase().includes(q)
    );
  }

  return (
    <AdminShell active="/admin/applications">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">Applications</h1>
      </div>

      <form className="card mt-6 flex flex-wrap items-end gap-3 p-4" method="get">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">
            Search
          </label>
          <input
            type="text"
            name="q"
            defaultValue={params.q}
            placeholder="Name, email, institution"
            className="input-field !py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Mode</label>
          <select name="mode" defaultValue={params.mode || ""} className="input-field !py-2">
            <option value="">All</option>
            <option value="school">School</option>
            <option value="external">External</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">
            Status
          </label>
          <select
            name="status"
            defaultValue={params.status || ""}
            className="input-field !py-2"
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">
            Payment
          </label>
          <select
            name="payment"
            defaultValue={params.payment || ""}
            className="input-field !py-2"
          >
            <option value="">All</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </div>
        <button type="submit" className="btn-primary !px-5 !py-2.5">
          Filter
        </button>
        {(params.q || params.mode || params.status || params.payment) && (
          <Link
            href="/admin/applications"
            className="text-sm font-medium text-ink-soft hover:text-ink"
          >
            Clear
          </Link>
        )}
      </form>

      <div className="card mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 text-xs uppercase text-ink-soft">
                <th className="px-6 py-3 font-medium">Applicant</th>
                <th className="px-6 py-3 font-medium">Institution</th>
                <th className="px-6 py-3 font-medium">Mode</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Payment</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr
                  key={app.id}
                  className="border-b border-black/5 last:border-0 hover:bg-surface-soft"
                >
                  <td className="px-6 py-3">
                    <Link
                      href={`/admin/applications/${app.id}`}
                      className="font-medium text-ink hover:opacity-70"
                    >
                      {app.fullName}
                    </Link>
                    <p className="text-xs text-ink-soft">{app.email}</p>
                  </td>
                  <td className="px-6 py-3 text-ink-soft">{app.institution}</td>
                  <td className="px-6 py-3">
                    <Badge value={app.mode} />
                  </td>
                  <td className="px-6 py-3">
                    <Badge value={app.status} />
                  </td>
                  <td className="px-6 py-3">
                    <Badge value={app.paymentStatus} />
                  </td>
                  <td className="px-6 py-3 text-ink">
                    {formatMoney(app.amount, app.currency)}
                  </td>
                  <td className="px-6 py-3 text-ink-soft">
                    {new Date(app.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {applications.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-ink-soft">
                    No applications match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
