"use client";

import { useState } from "react";
import type { Project, ProjectStatus } from "@/lib/db";
import Badge from "./Badge";
import ImagePicker from "./ImagePicker";

const STATUS_OPTIONS: ProjectStatus[] = ["planned", "ongoing", "completed"];

type Draft = {
  title: string;
  summary: string;
  description: string;
  imageUrl: string;
  status: ProjectStatus;
};

const EMPTY_DRAFT: Draft = {
  title: "",
  summary: "",
  description: "",
  imageUrl: "",
  status: "planned",
};

export default function ProjectManager({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [newDraft, setNewDraft] = useState<Draft>(EMPTY_DRAFT);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft>(EMPTY_DRAFT);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleCreate() {
    setError(null);
    if (!newDraft.title.trim() || !newDraft.summary.trim()) {
      setError("Title and summary are required");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDraft),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create project");
        return;
      }
      setProjects((prev) => [data as Project, ...prev]);
      setNewDraft(EMPTY_DRAFT);
    } catch {
      setError("Network error");
    } finally {
      setCreating(false);
    }
  }

  function startEdit(project: Project) {
    setEditingId(project.id);
    setEditDraft({
      title: project.title,
      summary: project.summary,
      description: project.description,
      imageUrl: project.imageUrl,
      status: project.status,
    });
  }

  async function saveEdit(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editDraft),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update project");
        return;
      }
      setProjects((prev) => prev.map((p) => (p.id === id ? (data as Project) : p)));
      setEditingId(null);
    } catch {
      setError("Network error");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to delete project");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError("Network error");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      <section className="card p-6">
        <h2 className="mb-4 font-semibold text-ink">Add a new project</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextInput
            label="Title"
            value={newDraft.title}
            onChange={(v) => setNewDraft((d) => ({ ...d, title: v }))}
          />
          <SelectInput
            label="Status"
            value={newDraft.status}
            onChange={(v) => setNewDraft((d) => ({ ...d, status: v as ProjectStatus }))}
          />
          <div className="sm:col-span-2">
            <TextInput
              label="Summary (shown on landing page)"
              value={newDraft.summary}
              onChange={(v) => setNewDraft((d) => ({ ...d, summary: v }))}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-field">Full description</label>
            <textarea
              rows={3}
              value={newDraft.description}
              onChange={(e) =>
                setNewDraft((d) => ({ ...d, description: e.target.value }))
              }
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <ImagePicker
              value={newDraft.imageUrl}
              onChange={(v) => setNewDraft((d) => ({ ...d, imageUrl: v }))}
            />
          </div>
        </div>
        {error && <p className="mt-3 text-sm text-accent-red">{error}</p>}
        <button
          onClick={handleCreate}
          disabled={creating}
          className="btn-primary mt-4"
        >
          {creating ? "Adding..." : "Add project"}
        </button>
      </section>

      <section className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="card p-6">
            {editingId === project.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextInput
                    label="Title"
                    value={editDraft.title}
                    onChange={(v) => setEditDraft((d) => ({ ...d, title: v }))}
                  />
                  <SelectInput
                    label="Status"
                    value={editDraft.status}
                    onChange={(v) =>
                      setEditDraft((d) => ({ ...d, status: v as ProjectStatus }))
                    }
                  />
                  <div className="sm:col-span-2">
                    <TextInput
                      label="Summary"
                      value={editDraft.summary}
                      onChange={(v) => setEditDraft((d) => ({ ...d, summary: v }))}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label-field">Full description</label>
                    <textarea
                      rows={3}
                      value={editDraft.description}
                      onChange={(e) =>
                        setEditDraft((d) => ({ ...d, description: e.target.value }))
                      }
                      className="input-field"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <ImagePicker
                      value={editDraft.imageUrl}
                      onChange={(v) => setEditDraft((d) => ({ ...d, imageUrl: v }))}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(project.id)}
                    disabled={busyId === project.id}
                    className="btn-primary"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  {project.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.imageUrl}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <h3 className="font-semibold text-ink">{project.title}</h3>
                      <Badge value={project.status} />
                    </div>
                    <p className="text-sm text-ink-soft">{project.summary}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => startEdit(project)} className="btn-secondary !px-4 !py-2">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    disabled={busyId === project.id}
                    className="btn-danger !px-4 !py-2"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-sm text-ink-soft">No projects yet. Add one above.</p>
        )}
      </section>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="label-field">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field"
      />
    </div>
  );
}

function SelectInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="label-field">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field"
      >
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}
