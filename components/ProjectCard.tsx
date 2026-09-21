import type { Project } from "@/lib/db";
import Badge from "./Badge";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(30,28,21,0.1)]">
      {project.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.imageUrl}
          alt=""
          className="h-40 w-full object-cover"
        />
      ) : (
        <div className="h-40 w-full bg-gradient-to-br from-accent-yellow/30 via-surface-soft to-accent-red/20" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
          <Badge value={project.status} />
        </div>
        <p className="mb-4 text-sm leading-6 text-ink-soft">{project.summary}</p>
        <p className="mt-auto text-xs text-ink-soft/70">
          Updated {new Date(project.updatedAt).toLocaleDateString()}
        </p>
      </div>
    </article>
  );
}
