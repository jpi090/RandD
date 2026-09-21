import { NextRequest, NextResponse } from "next/server";
import { createProject } from "@/lib/db";

const VALID_STATUSES = new Set(["planned", "ongoing", "completed"]);

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const status = VALID_STATUSES.has(body.status as string)
    ? (body.status as "planned" | "ongoing" | "completed")
    : "planned";
  const imageUrl = typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";

  if (!title || !summary) {
    return NextResponse.json(
      { error: "Title and summary are required" },
      { status: 400 }
    );
  }

  const project = await createProject({
    title,
    summary,
    description,
    imageUrl,
    status,
  });

  return NextResponse.json(project, { status: 201 });
}
