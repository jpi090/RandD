"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatMoney, REGISTRATION_FEE } from "@/lib/config";

type Mode = "school" | "external";

export default function RegisterPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("school");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    payload.mode = mode;

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      router.push(`/payment/${data.id}`);
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-3xl font-bold text-ink">IT Registration</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Register for your Industrial Training attachment. A registration
            fee of{" "}
            <span className="font-semibold text-ink">
              {formatMoney(REGISTRATION_FEE)}
            </span>{" "}
            applies whether you are attaching within the department or
            externally.
          </p>

          <form onSubmit={handleSubmit} className="card mt-8 space-y-8 p-6 sm:p-8">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-ink">
                Where will you do your IT?
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`pill-toggle ${
                    mode === "school"
                      ? "border-ink bg-surface-soft"
                      : "border-black/10"
                  }`}
                >
                  <input
                    type="radio"
                    name="modeSelector"
                    value="school"
                    checked={mode === "school"}
                    onChange={() => setMode("school")}
                    className="mr-2"
                  />
                  <span className="font-medium text-ink">
                    In the department (School-based)
                  </span>
                  <p className="mt-1 text-xs text-ink-soft">
                    Work on a live R&amp;D department project, supervised
                    on-site.
                  </p>
                </label>
                <label
                  className={`pill-toggle ${
                    mode === "external"
                      ? "border-ink bg-surface-soft"
                      : "border-black/10"
                  }`}
                >
                  <input
                    type="radio"
                    name="modeSelector"
                    value="external"
                    checked={mode === "external"}
                    onChange={() => setMode("external")}
                    className="mr-2"
                  />
                  <span className="font-medium text-ink">
                    At an external organisation
                  </span>
                  <p className="mt-1 text-xs text-ink-soft">
                    Register your placement details for department records.
                  </p>
                </label>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="mb-1 text-sm font-semibold text-ink">
                Student details
              </legend>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full name" name="fullName" required />
                <Field label="Email address" name="email" type="email" required />
                <Field label="Phone number" name="phone" required />
                <Field
                  label="National ID / Admission No."
                  name="idNumber"
                  required
                />
                <Field label="Institution" name="institution" required />
                <Field label="Course / Programme" name="course" required />
                <Field label="Year of study" name="yearOfStudy" required />
              </div>
            </fieldset>

            {mode === "school" ? (
              <fieldset className="space-y-4">
                <legend className="mb-1 text-sm font-semibold text-ink">
                  Department placement
                </legend>
                <Field
                  label="Preferred project / unit (optional)"
                  name="preferredUnit"
                  placeholder="e.g. Smart Campus Sensor Network"
                />
              </fieldset>
            ) : (
              <fieldset className="space-y-4">
                <legend className="mb-1 text-sm font-semibold text-ink">
                  External organisation details
                </legend>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Organisation name" name="orgName" required />
                  <Field label="Organisation location" name="orgLocation" required />
                  <Field label="Supervisor name (optional)" name="supervisorName" />
                  <Field
                    label="Supervisor contact (optional)"
                    name="supervisorContact"
                  />
                </div>
              </fieldset>
            )}

            <fieldset className="space-y-4">
              <legend className="mb-1 text-sm font-semibold text-ink">
                Attachment period
              </legend>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Start date" name="startDate" type="date" required />
                <Field label="End date" name="endDate" type="date" required />
              </div>
              <div>
                <label className="label-field">Additional notes (optional)</label>
                <textarea name="notes" rows={3} className="input-field" />
              </div>
            </fieldset>

            {error && (
              <p className="rounded-2xl bg-accent-red/10 px-4 py-2 text-sm text-accent-red">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between border-t border-black/5 pt-6">
              <p className="text-sm text-ink-soft">
                Registration fee:{" "}
                <span className="font-semibold text-ink">
                  {formatMoney(REGISTRATION_FEE)}
                </span>
              </p>
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? "Submitting..." : "Continue to payment"}
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-field">
        {label}
        {required && <span className="text-accent-red"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="input-field"
      />
    </div>
  );
}
