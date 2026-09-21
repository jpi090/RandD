import { notFound } from "next/navigation";
import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import Badge from "@/components/Badge";
import StatusUpdater from "@/components/StatusUpdater";
import { getApplication } from "@/lib/db";
import { formatMoney } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = getApplication(id);
  if (!app) notFound();

  return (
    <AdminShell active="/admin/applications">
      <Link
        href="/admin/applications"
        className="text-sm font-medium text-ink-soft hover:text-ink"
      >
        &larr; Back to applications
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{app.fullName}</h1>
          <p className="mt-1 text-sm text-ink-soft">{app.email}</p>
          <div className="mt-3 flex gap-2">
            <Badge value={app.mode} />
            <Badge value={app.status} />
            <Badge value={app.paymentStatus} />
          </div>
        </div>
        <StatusUpdater applicationId={app.id} currentStatus={app.status} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="mb-4 font-semibold text-ink">Student details</h2>
          <dl className="space-y-2 text-sm">
            <Row label="Phone" value={app.phone} />
            <Row label="National ID / Admission No." value={app.idNumber} />
            <Row label="Institution" value={app.institution} />
            <Row label="Course" value={app.course} />
            <Row label="Year of study" value={app.yearOfStudy} />
          </dl>
        </section>

        <section className="card p-6">
          <h2 className="mb-4 font-semibold text-ink">Attachment details</h2>
          <dl className="space-y-2 text-sm">
            <Row label="Mode" value={app.mode === "school" ? "School-based" : "External"} />
            {app.mode === "school" ? (
              <Row label="Preferred unit/project" value={app.preferredUnit || "—"} />
            ) : (
              <>
                <Row label="Organisation" value={app.orgName || "—"} />
                <Row label="Location" value={app.orgLocation || "—"} />
                <Row label="Supervisor" value={app.supervisorName || "—"} />
                <Row label="Supervisor contact" value={app.supervisorContact || "—"} />
              </>
            )}
            <Row label="Start date" value={app.startDate} />
            <Row label="End date" value={app.endDate} />
            <Row label="Notes" value={app.notes || "—"} />
          </dl>
        </section>

        <section className="card p-6 lg:col-span-2">
          <h2 className="mb-4 font-semibold text-ink">Payment</h2>
          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <Row label="Amount" value={formatMoney(app.amount, app.currency)} />
            <Row label="Status" value={app.paymentStatus} />
            <Row label="Method" value={app.paymentMethod || "—"} />
            <Row label="Reference" value={app.paymentRef || "—"} />
            <Row
              label="Paid at"
              value={app.paidAt ? new Date(app.paidAt).toLocaleString() : "—"}
            />
            <Row
              label="Submitted"
              value={new Date(app.createdAt).toLocaleString()}
            />
          </dl>
        </section>
      </div>
    </AdminShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-ink-soft">{label}</dt>
      <dd className="mb-2 text-ink">{value}</dd>
    </>
  );
}
