"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Method = "card" | "mobile_money";

export default function PaymentForm({
  applicationId,
}: {
  applicationId: string;
}) {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("mobile_money");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/payment/${applicationId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Payment failed. Please try again.");
        setSubmitting(false);
        return;
      }
      router.push(`/receipt/${applicationId}`);
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-semibold text-ink">
          Choose a payment method
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label
            className={`pill-toggle ${
              method === "mobile_money"
                ? "border-ink bg-surface-soft"
                : "border-black/10"
            }`}
          >
            <input
              type="radio"
              name="method"
              value="mobile_money"
              checked={method === "mobile_money"}
              onChange={() => setMethod("mobile_money")}
              className="mr-2"
            />
            Mobile Money
          </label>
          <label
            className={`pill-toggle ${
              method === "card" ? "border-ink bg-surface-soft" : "border-black/10"
            }`}
          >
            <input
              type="radio"
              name="method"
              value="card"
              checked={method === "card"}
              onChange={() => setMethod("card")}
              className="mr-2"
            />
            Card
          </label>
        </div>
      </div>

      {method === "mobile_money" && (
        <div>
          <label className="label-field">Phone number for STK push (demo)</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07xx xxx xxx"
            className="input-field"
          />
        </div>
      )}

      {method === "card" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label-field">Card number (demo)</label>
            <input
              type="text"
              placeholder="4242 4242 4242 4242"
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Expiry / CVC (demo)</label>
            <input type="text" placeholder="12/29  ·  123" className="input-field" />
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-accent-yellow/15 px-4 py-3 text-xs leading-5 text-[#6b5209]">
        This is a <strong>demo payment gateway</strong>. No real charge is made
        and no real card or mobile money details are transmitted anywhere —
        this screen only simulates a successful payment for demonstration
        purposes.
      </div>

      {error && (
        <p className="rounded-2xl bg-accent-red/10 px-4 py-2 text-sm text-accent-red">
          {error}
        </p>
      )}

      <button
        onClick={handlePay}
        disabled={submitting}
        className="btn-primary w-full"
      >
        {submitting ? "Processing..." : "Confirm & Pay"}
      </button>
    </div>
  );
}
