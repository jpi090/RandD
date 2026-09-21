import Link from "next/link";
import LogoutButton from "./LogoutButton";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "▦" },
  { href: "/admin/applications", label: "Applications", icon: "≡" },
  { href: "/admin/projects", label: "Projects", icon: "◈" },
  { href: "/admin/settings", label: "Settings", icon: "⚙" },
];

export default function AdminShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: string;
}) {
  return (
    <div className="flex min-h-screen flex-1 gap-4 bg-cream p-4">
      <aside className="card flex w-64 shrink-0 flex-col justify-between p-4">
        <div>
          <div className="mb-8 flex items-center gap-2 px-2 pt-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-surface">
              RD
            </span>
            <span className="text-sm font-semibold text-ink">Admin panel</span>
          </div>
          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition ${
                  active === item.href
                    ? "bg-ink text-surface"
                    : "text-ink-soft hover:bg-surface-soft hover:text-ink"
                }`}
              >
                <span aria-hidden className="text-base leading-none">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="space-y-1.5 border-t border-black/5 pt-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface-soft hover:text-ink"
          >
            <span aria-hidden>&#8599;</span>
            View public site
          </Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 overflow-x-auto">{children}</main>
    </div>
  );
}
