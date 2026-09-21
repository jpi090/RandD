import AdminShell from "@/components/AdminShell";
import ThemeEditor from "@/components/ThemeEditor";
import { DEFAULT_THEME, getTheme } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminSettingsPage() {
  const theme = getTheme();

  return (
    <AdminShell active="/admin/settings">
      <h1 className="text-2xl font-bold text-ink">Settings</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Change the color theme used across the public site and this admin panel.
      </p>
      <div className="mt-6">
        <ThemeEditor initialTheme={theme} defaultTheme={DEFAULT_THEME} />
      </div>
    </AdminShell>
  );
}
