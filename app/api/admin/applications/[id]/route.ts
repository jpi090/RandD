import { NextRequest, NextResponse } from "next/server";
import { getApplication, updateApplication } from "@/lib/db";

const VALID_STATUSES = new Set(["pending", "approved", "rejected"]);

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const application = getApplication(id);
  if (!application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!VALID_STATUSES.has(body.status as string)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await updateApplication(id, {
    status: body.status as "pending" | "approved" | "rejected",
  });

  return NextResponse.json(updated);
}
