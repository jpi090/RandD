import { NextRequest, NextResponse } from "next/server";
import { createApplication } from "@/lib/db";
import { CURRENCY, REGISTRATION_FEE } from "@/lib/config";

const REQUIRED_FIELDS = [
  "fullName",
  "email",
  "phone",
  "idNumber",
  "institution",
  "course",
  "yearOfStudy",
  "mode",
  "startDate",
  "endDate",
] as const;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  for (const field of REQUIRED_FIELDS) {
    const value = body[field];
    if (typeof value !== "string" || value.trim() === "") {
      return NextResponse.json(
        { error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  const mode = body.mode as string;
  if (mode !== "school" && mode !== "external") {
    return NextResponse.json({ error: "Invalid attachment mode" }, { status: 400 });
  }

  if (mode === "external") {
    if (
      typeof body.orgName !== "string" ||
      body.orgName.trim() === "" ||
      typeof body.orgLocation !== "string" ||
      body.orgLocation.trim() === ""
    ) {
      return NextResponse.json(
        { error: "Organisation name and location are required for external IT" },
        { status: 400 }
      );
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(body.email as string)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const startDate = new Date(body.startDate as string);
  const endDate = new Date(body.endDate as string);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return NextResponse.json({ error: "Invalid start/end date" }, { status: 400 });
  }
  if (endDate <= startDate) {
    return NextResponse.json(
      { error: "End date must be after start date" },
      { status: 400 }
    );
  }

  const application = await createApplication({
    fullName: (body.fullName as string).trim(),
    email: (body.email as string).trim(),
    phone: (body.phone as string).trim(),
    idNumber: (body.idNumber as string).trim(),
    institution: (body.institution as string).trim(),
    course: (body.course as string).trim(),
    yearOfStudy: (body.yearOfStudy as string).trim(),
    mode,
    orgName: typeof body.orgName === "string" ? body.orgName.trim() : undefined,
    orgLocation:
      typeof body.orgLocation === "string" ? body.orgLocation.trim() : undefined,
    supervisorName:
      typeof body.supervisorName === "string"
        ? body.supervisorName.trim()
        : undefined,
    supervisorContact:
      typeof body.supervisorContact === "string"
        ? body.supervisorContact.trim()
        : undefined,
    preferredUnit:
      typeof body.preferredUnit === "string" ? body.preferredUnit.trim() : undefined,
    startDate: body.startDate as string,
    endDate: body.endDate as string,
    notes: typeof body.notes === "string" ? body.notes.trim() : undefined,
    amount: REGISTRATION_FEE,
    currency: CURRENCY,
  });

  return NextResponse.json({ id: application.id }, { status: 201 });
}
