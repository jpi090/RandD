import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { listProjects } from "@/lib/db";
import { DEPARTMENT_NAME, formatMoney, REGISTRATION_FEE } from "@/lib/config";

export const dynamic = "force-dynamic";

export default function Home() {
  const projects = listProjects();

  return (
    <div className="flex flex-1 flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
          <div className="relative overflow-hidden rounded-[40px] bg-surface-soft px-6 py-16 text-center sm:py-24">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 right-[-10%] h-80 w-80 rounded-full bg-accent-yellow/40 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[-15%] left-[-8%] h-72 w-72 rounded-full bg-accent-red/30 blur-3xl"
            />

            <div className="relative">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-soft">
                {DEPARTMENT_NAME}
              </p>
              <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Research, innovation, and hands-on Industrial Training
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">
                Explore the projects our department is running, and register for
                your IT (Industrial Training) attachment — whether you&apos;ll
                complete it here in the department or with an external
                organisation.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/register" className="btn-primary">
                  Register for IT Attachment
                </Link>
                <Link href="#projects" className="btn-secondary">
                  View Department Projects
                </Link>
              </div>
              <p className="mt-4 text-xs text-ink-soft">
                Registration fee: {formatMoney(REGISTRATION_FEE)}
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-8">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="card p-6">
              <h2 className="mb-2 text-lg font-semibold text-ink">Who we are</h2>
              <p className="text-sm leading-6 text-ink-soft">
                The {DEPARTMENT_NAME} drives applied research and innovation
                projects, and coordinates Industrial Training placements for
                students across our institution.
              </p>
            </div>
            <div className="card p-6">
              <h2 className="mb-2 text-lg font-semibold text-ink">
                School-based IT
              </h2>
              <p className="text-sm leading-6 text-ink-soft">
                Complete your attachment working directly on a department
                project, supervised by our research staff.
              </p>
            </div>
            <div className="card p-6">
              <h2 className="mb-2 text-lg font-semibold text-ink">
                External IT
              </h2>
              <p className="text-sm leading-6 text-ink-soft">
                Doing your attachment at an external company? Register here so
                the department can track and document your placement.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-ink">Department Projects</h2>
              <p className="mt-1 text-sm text-ink-soft">
                A look at what the R&amp;D department is currently working on.
              </p>
            </div>
          </div>

          {projects.length === 0 ? (
            <p className="text-sm text-ink-soft">
              No projects published yet. Check back soon.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
