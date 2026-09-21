"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-medium text-ink-soft hover:bg-surface-soft hover:text-ink"
    >
      <span aria-hidden>&larr;</span>
      Log out
    </button>
  );
}
