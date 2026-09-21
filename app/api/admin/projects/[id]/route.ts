import { NextRequest, NextResponse } from "next/server";
import { deleteProject, updateProject } from "@/lib/db";

const VALID_STATUSES = new Set(["planned", "ongoing", "completed"]);

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const update: Record<string, unknown> = {};
  if (typeof body.title === "string") update.title = body.title.trim();
  if (typeof body.summary === "string") update.summary = body.summary.trim();
  if (typeof body.description === "string")
    update.description = body.description.trim();
  if (typeof body.imageUrl === "string") update.imageUrl = body.imageUrl.trim();
  if (VALID_STATUSES.has(body.status as string)) update.status = body.status;

  const project = await updateProject(id, update);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json(project);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await deleteProject(id);
  if (!deleted) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
