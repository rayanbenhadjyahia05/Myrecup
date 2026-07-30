"use client";

import { usePathname, useRouter } from "next/navigation";
import Icon from "@/components/Icon";

export default function AdminLogout() {
  const router = useRouter();
  const pathname = usePathname();

  // Pas de bouton de déconnexion sur la page de connexion elle-même.
  if (pathname === "/admin/login") return null;

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
    >
      <Icon name="logout" size={16} />
      Déconnexion
    </button>
  );
}
