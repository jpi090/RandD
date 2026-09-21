import { NextRequest, NextResponse } from "next/server";
import { updateTheme, type ThemeColors } from "@/lib/db";

const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;
const FIELDS: (keyof ThemeColors)[] = [
  "cream",
  "surface",
  "surfaceSoft",
  "ink",
  "inkSoft",
  "accentYellow",
  "accentRed",
  "accentGreen",
];

export async function PATCH(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const theme = {} as ThemeColors;
  for (const field of FIELDS) {
    const value = body[field];
    if (typeof value !== "string" || !HEX_PATTERN.test(value)) {
      return NextResponse.json(
        { error: `Invalid or missing color for "${field}" (expected #rrggbb)` },
        { status: 400 }
      );
    }
    theme[field] = value;
  }

  const updated = await updateTheme(theme);
  return NextResponse.json(updated);
}
