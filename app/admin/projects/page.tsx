import AdminShell from "@/components/AdminShell";
import ProjectManager from "@/components/ProjectManager";
import { listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminProjectsPage() {
  const projects = listProjects();

  return (
    <AdminShell active="/admin/projects">
      <h1 className="text-2xl font-bold text-ink">Projects</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Manage the projects shown on the public landing page.
      </p>
      <div className="mt-6">
        <ProjectManager initialProjects={projects} />
      </div>
    </AdminShell>
  );
}
