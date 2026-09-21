import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";
import { getTheme, type ThemeColors } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "R&D Department",
  description:
    "Research & Development Department — projects, industrial attachment (IT) registration and student services.",
};

function themeStyleVars(theme: ThemeColors): CSSProperties {
  return {
    "--color-cream": theme.cream,
    "--color-surface": theme.surface,
    "--color-surface-soft": theme.surfaceSoft,
    "--color-ink": theme.ink,
    "--color-ink-soft": theme.inkSoft,
    "--color-accent-yellow": theme.accentYellow,
    "--color-accent-red": theme.accentRed,
    "--color-accent-green": theme.accentGreen,
  } as CSSProperties;
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const theme = getTheme();

  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={themeStyleVars(theme)}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
