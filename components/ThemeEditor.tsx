"use client";

import { useEffect, useState } from "react";
import type { ThemeColors } from "@/lib/db";
import { THEME_PRESETS } from "@/lib/themes";

const VAR_MAP: Record<keyof ThemeColors, string> = {
  cream: "--color-cream",
  surface: "--color-surface",
  surfaceSoft: "--color-surface-soft",
  ink: "--color-ink",
  inkSoft: "--color-ink-soft",
  accentYellow: "--color-accent-yellow",
  accentRed: "--color-accent-red",
  accentGreen: "--color-accent-green",
};

const FIELD_LABELS: { key: keyof ThemeColors; label: string; hint: string }[] = [
  { key: "cream", label: "Page background", hint: "Behind everything" },
  { key: "surface", label: "Card surface", hint: "Card backgrounds" },
  { key: "surfaceSoft", label: "Soft surface", hint: "Inputs, subtle fills" },
  { key: "ink", label: "Text / dark elements", hint: "Body text, buttons, dark cards" },
  { key: "inkSoft", label: "Muted text", hint: "Secondary text" },
  { key: "accentYellow", label: "Accent 1", hint: "Highlights, pending/warning" },
  { key: "accentRed", label: "Accent 2", hint: "Alerts, unpaid/rejected" },
  { key: "accentGreen", label: "Accent 3", hint: "Success, paid/approved" },
];

function applyPreview(theme: ThemeColors) {
  const root = document.documentElement;
  for (const key of Object.keys(VAR_MAP) as (keyof ThemeColors)[]) {
    root.style.setProperty(VAR_MAP[key], theme[key]);
  }
}

export default function ThemeEditor({
  initialTheme,
  defaultTheme,
}: {
  initialTheme: ThemeColors;
  defaultTheme: ThemeColors;
}) {
  const [draft, setDraft] = useState<ThemeColors>(initialTheme);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyPreview(draft);
  }, [draft]);

  useEffect(() => {
    // Revert to the persisted theme if this editor unmounts without saving
    // (e.g. the admin navigates away). Runs once, on unmount only.
    return () => applyPreview(initialTheme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateField(key: keyof ThemeColors, value: string) {
    setSaved(false);
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function applyPreset(colors: ThemeColors) {
    setSaved(false);
    setDraft(colors);
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/theme", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save theme");
        return;
      }
      setSaved(true);
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="card p-6">
        <h2 className="mb-1 font-semibold text-ink">Presets</h2>
        <p className="mb-4 text-sm text-ink-soft">
          Pick a starting palette, then fine-tune below if you like.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {THEME_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.colors)}
              className="rounded-2xl border border-black/10 p-3 text-left transition hover:border-black/25"
              style={{ backgroundColor: preset.colors.surface }}
            >
              <div className="mb-2 flex overflow-hidden rounded-full">
                {[
                  preset.colors.cream,
                  preset.colors.accentYellow,
                  preset.colors.accentRed,
                  preset.colors.accentGreen,
                  preset.colors.ink,
                ].map((c, i) => (
                  <span key={i} className="h-4 flex-1" style={{ backgroundColor: c }} />
                ))}
              </div>
              <span className="text-xs font-semibold" style={{ color: preset.colors.ink }}>
                {preset.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-ink">Customize colors</h2>
          <button
            type="button"
            onClick={() => applyPreset(defaultTheme)}
            className="text-sm font-medium text-ink-soft hover:text-ink"
          >
            Reset to default
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FIELD_LABELS.map(({ key, label, hint }) => (
            <div key={key} className="flex items-center gap-3">
              <input
                type="color"
                value={draft[key]}
                onChange={(e) => updateField(key, e.target.value)}
                className="h-10 w-10 shrink-0 cursor-pointer rounded-lg border border-black/10 bg-transparent p-0.5"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{label}</p>
                <p className="truncate text-xs text-ink-soft">{hint}</p>
              </div>
              <input
                type="text"
                value={draft[key]}
                onChange={(e) => updateField(key, e.target.value)}
                className="w-24 shrink-0 rounded-lg border border-black/10 bg-surface-soft px-2 py-1.5 font-mono text-xs text-ink"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-3">
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? "Saving..." : "Save theme"}
        </button>
        {saved && (
          <span className="text-sm font-medium text-accent-green">
            Saved — this is now live for all visitors.
          </span>
        )}
        {error && <span className="text-sm text-accent-red">{error}</span>}
      </div>
    </div>
  );
}
