import { notFound, redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PaymentForm from "@/components/PaymentForm";
import { getApplication } from "@/lib/db";
import { formatMoney } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = getApplication(id);
  if (!application) notFound();
  if (application.paymentStatus === "paid") redirect(`/receipt/${id}`);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-12">
          <h1 className="text-2xl font-bold text-ink">
            Complete your registration payment
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Application reference:{" "}
            <span className="font-mono text-ink">{application.id}</span>
          </p>

          <div className="card relative mt-6 overflow-hidden p-6">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-yellow/30 blur-2xl"
            />
            <div className="relative flex items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-accent-yellow/25 text-center">
                <span className="text-lg font-bold leading-tight text-ink">
                  {formatMoney(application.amount, application.currency)}
                </span>
              </div>
              <dl className="grid flex-1 grid-cols-2 gap-y-2 text-sm">
                <dt className="text-ink-soft">Applicant</dt>
                <dd className="text-right text-ink">{application.fullName}</dd>
                <dt className="text-ink-soft">Attachment mode</dt>
                <dd className="text-right capitalize text-ink">
                  {application.mode}
                </dd>
                <dt className="text-ink-soft">Period</dt>
                <dd className="text-right text-ink">
                  {application.startDate} &rarr; {application.endDate}
                </dd>
              </dl>
            </div>
          </div>

          <div className="card mt-6 p-6">
            <PaymentForm applicationId={application.id} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
