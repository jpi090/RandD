import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getApplication, updateApplication } from "@/lib/db";

const VALID_METHODS = new Set(["card", "mobile_money"]);

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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
