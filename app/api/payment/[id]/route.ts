import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getApplication, updateApplication } from "@/lib/db";

const VALID_METHODS = new Set(["card", "mobile_money"]);

// The demo gateway marks applications as paid without any real charge, so it
// is only enabled outside production unless explicitly opted in via env.
function demoPaymentsEnabled(): boolean {
  if (process.env.ALLOW_DEMO_PAYMENTS === "true") return true;
  if (process.env.ALLOW_DEMO_PAYMENTS === "false") return false;
  return process.env.NODE_ENV !== "production";
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!demoPaymentsEnabled()) {
    return NextResponse.json(
      { error: "Online payment is not available yet. Please contact the department." },
      { status: 503 }
    );
  }

  const { id } = await params;
  const application = getApplication(id);
  if (!application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }
  if (application.paymentStatus === "paid") {
    return NextResponse.json({ ref: application.paymentRef });
  }

  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    // no body is fine, default to card
  }
  const method = VALID_METHODS.has(body.method as string)
    ? (body.method as string)
    : "card";

  const ref = `RND-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  await updateApplication(id, {
    paymentStatus: "paid",
    paymentMethod: method,
    paymentRef: ref,
    paidAt: new Date().toISOString(),
  });

  return NextResponse.json({ ref });
}
