"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeShort, type Locale } from "@/lib/i18n/config";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  // Reconstruit le chemin sans le préfixe de langue actuel
  const segments = pathname.split("/");
  const rest = "/" + segments.slice(2).join("/");

  return (
    <div
      className="flex items-center rounded-lg bg-primary-50 p-0.5 dark:bg-white/5"
      role="group"
      aria-label="Langue"
    >
      {locales.map((loc) => {
        const href = `/${loc}${rest === "/" ? "" : rest}`;
        const active = loc === locale;
        return (
          <Link
            key={loc}
            href={href}
            hrefLang={loc}
            aria-current={active ? "true" : undefined}
            className={`min-w-[28px] rounded-md px-2 py-1 text-center text-xs font-semibold transition-colors ${
              active
                ? "bg-primary text-white shadow-sm"
                : "text-ink-muted hover:text-primary"
            }`}
          >
            {localeShort[loc]}
          </Link>
        );
      })}
    </div>
  );
}
