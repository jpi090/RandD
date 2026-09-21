import Link from "next/link";
import { DEPARTMENT_NAME } from "@/lib/config";

export default function Navbar() {
  return (
    <div className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
      <header className="card flex items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-surface">
            RD
          </span>
          <span className="hidden sm:inline">{DEPARTMENT_NAME}</span>
          <span className="sm:hidden">R&amp;D Dept</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm font-medium text-ink-soft">
          <Link
            href="/#projects"
            className="hidden rounded-full px-4 py-2 hover:bg-surface-soft hover:text-ink sm:inline-block"
          >
            Projects
          </Link>
          <Link
            href="/#about"
            className="hidden rounded-full px-4 py-2 hover:bg-surface-soft hover:text-ink sm:inline-block"
          >
            About
          </Link>
          <Link href="/register" className="btn-primary !px-5 !py-2.5">
            Register for IT
          </Link>
        </nav>
      </header>
    </div>
  );
}
