import Link from "next/link";
import { DEPARTMENT_NAME } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-ink-soft">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {DEPARTMENT_NAME}. All rights reserved.
        </p>
        <Link href="/admin/login" className="hover:text-ink">
          Staff / Admin login
        </Link>
      </div>
    </footer>
  );
}
