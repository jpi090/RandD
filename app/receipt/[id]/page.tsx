import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrintButton from "@/components/PrintButton";
import { getApplication } from "@/lib/db";
import { DEPARTMENT_NAME, formatMoney } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = getApplication(id);
  if (!application) notFound();
  if (application.paymentStatus !== "paid") redirect(`/payment/${id}`);

  return (
    <div className="flex flex-1 flex-col">
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-12">
          <div className="mb-6 text-center print:hidden">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-green/15 text-accent-green">
              ✓
            </div>
            <h1 className="text-2xl font-bold text-ink">Registration complete</h1>
            <p className="mt-1 text-sm text-ink-soft">
              A confirmation has been recorded. Keep this receipt for your
              records.
            </p>
          </div>

          <div className="card p-8">
            <div className="mb-6 flex items-center justify-between border-b border-black/5 pb-4">
              <div>
                <p className="font-semibold text-ink">{DEPARTMENT_NAME}</p>
                <p className="text-xs text-ink-soft">IT Registration Receipt</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-ink-soft">Reference</p>
                <p className="font-mono text-sm text-ink">
                  {application.paymentRef}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              <dt className="text-ink-soft">Applicant</dt>
              <dd className="text-right text-ink">{application.fullName}</dd>

              <dt className="text-ink-soft">Email</dt>
              <dd className="text-right text-ink">{application.email}</dd>

              <dt className="text-ink-soft">Institution</dt>
              <dd className="text-right text-ink">{application.institution}</dd>

              <dt className="text-ink-soft">Attachment mode</dt>
              <dd className="text-right capitalize text-ink">
                {application.mode === "school"
                  ? "School-based (in department)"
                  : `External — ${application.orgName}`}
              </dd>

              <dt className="text-ink-soft">Period</dt>
              <dd className="text-right text-ink">
                {application.startDate} &rarr; {application.endDate}
              </dd>

              <dt className="text-ink-soft">Payment method</dt>
              <dd className="text-right capitalize text-ink">
                {application.paymentMethod?.replace("_", " ")}
              </dd>

              <dt className="text-ink-soft">Paid at</dt>
              <dd className="text-right text-ink">
                {application.paidAt &&
                  new Date(application.paidAt).toLocaleString()}
              </dd>

              <dt className="border-t border-black/5 pt-3 font-semibold text-ink">
                Amount paid
              </dt>
              <dd className="border-t border-black/5 pt-3 text-right text-lg font-bold text-accent-green">
                {formatMoney(application.amount, application.currency)}
              </dd>
            </dl>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 print:hidden">
            <PrintButton />
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
