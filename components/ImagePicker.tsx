"use client";

import { useRef, useState } from "react";

export default function ImagePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      onChange(data.url);
    } catch {
      setError("Network error while uploading");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="label-field">Project image</label>

      {value ? (
        <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-black/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-sm text-surface hover:bg-ink"
            aria-label="Remove image"
          >
            &times;
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex h-36 w-full flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-black/20 bg-surface-soft text-sm text-ink-soft hover:border-ink/30 hover:text-ink disabled:opacity-60"
        >
          <span className="text-lg">+</span>
          <span>{uploading ? "Uploading..." : "Click to select an image"}</span>
          <span className="text-xs text-ink-soft/70">PNG, JPEG, WEBP or GIF, up to 5MB</span>
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={handleFileChange}
        className="hidden"
      />

      {error && <p className="mt-2 text-sm text-accent-red">{error}</p>}
    </div>
  );
}
