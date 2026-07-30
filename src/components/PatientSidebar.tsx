"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { patientNavItems } from "@/lib/patient";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

function NavItems({
  locale,
  dict,
  onNavigate,
}: {
  locale: Locale;
  dict: Dictionary;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const base = `/${locale}/patient`;
  return (
    <nav className="flex flex-col gap-1">
      {patientNavItems.map((item) => {
        const href = `${base}${item.segment}`;
        const active = item.segment === "" ? pathname === base : pathname.startsWith(href);
        return (
          <Link
            key={item.key}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-primary text-white shadow-glass"
                : "text-ink-muted hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
            }`}
          >
            <Icon name={item.icon} size={18} />
            {dict.patientNav[item.key]}
          </Link>
        );
      })}
    </nav>
  );
}

export default function PatientSidebar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Barre mobile : bouton pour ouvrir le menu de l'espace patient */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="glass flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-ink-muted"
        >
          <Icon name="menu" size={18} />
          {dict.sidebar.mobileMenu}
        </button>
      </div>

      {/* Sidebar bureau */}
      <aside className="glass hidden h-fit rounded-3xl p-4 lg:block">
        <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint">
          {dict.sidebar.title}
        </p>
        <NavItems locale={locale} dict={dict} />
      </aside>

      {/* Panneau mobile coulissant */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 start-0 h-full w-72 max-w-[80%] bg-surface p-4 shadow-glass">
            <div className="flex items-center justify-between px-2 pb-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-ink-faint">
                {dict.sidebar.title}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-primary-50 dark:hover:bg-white/10"
              >
                <Icon name="close" size={20} />
              </button>
            </div>
            <NavItems locale={locale} dict={dict} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
