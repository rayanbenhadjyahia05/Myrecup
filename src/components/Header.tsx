"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

export default function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const home = `/${locale}`;
  const navLinks = [
    { href: home, label: dict.nav.home, exact: true },
    { href: `/${locale}/medecins`, label: dict.doctors.navLabel, exact: false },
    { href: `/${locale}/patient`, label: dict.nav.patientSpace, exact: false },
  ];

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line glass">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href={home} className="flex items-center" onClick={() => setOpen(false)}>
          <Logo markSize={36} />
        </Link>

        {/* Navigation bureau */}
        <nav className="hidden items-center gap-2 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href, link.exact)
                  ? "bg-primary-50 text-primary dark:bg-white/10 dark:text-primary-200"
                  : "text-ink-muted hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <LanguageSwitcher locale={locale} />
          <ThemeToggle />
        </nav>

        {/* Actions mobile */}
        <div className="flex items-center gap-1 sm:hidden">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      {/* Menu déroulant mobile */}
      {open && (
        <nav className="border-t border-line px-4 py-3 sm:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive(link.href, link.exact)
                  ? "bg-primary-50 text-primary dark:bg-white/10 dark:text-primary-200"
                  : "text-ink-muted hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
