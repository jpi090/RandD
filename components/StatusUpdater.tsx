"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ApplicationStatus } from "@/lib/db";

export default function StatusUpdater({
  applicationId,
  currentStatus,
}: {
  applicationId: string;
  currentStatus: ApplicationStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<ApplicationStatus>(currentStatus);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpdate(next: ApplicationStatus) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/applications/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to update status");
        setSaving(false);
        return;
      }
      setStatus(next);
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  const options: { value: ApplicationStatus; label: string; className: string }[] = [
    {
      value: "approved",
      label: "Approve",
      className: "bg-accent-green text-surface hover:opacity-90",
    },
    {
      value: "rejected",
      label: "Reject",
      className: "bg-accent-red text-surface hover:opacity-90",
    },
    {
      value: "pending",
      label: "Mark pending",
      className: "bg-ink text-surface hover:opacity-90",
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options
          .filter((opt) => opt.value !== status)
          .map((opt) => (
            <button
              key={opt.value}
              disabled={saving}
              onClick={() => handleUpdate(opt.value)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-60 ${opt.className}`}
            >
              {opt.label}
            </button>
          ))}
      </div>
      {error && <p className="mt-2 text-sm text-accent-red">{error}</p>}
    </div>
  );
}
