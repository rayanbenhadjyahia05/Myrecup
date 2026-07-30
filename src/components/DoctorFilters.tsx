"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import type { Locale } from "@/lib/i18n/config";

interface Labels {
  searchPlaceholder: string;
  specialtyAll: string;
  cityAll: string;
  reset: string;
}

export default function DoctorFilters({
  locale,
  q,
  specialite,
  ville,
  specialties,
  cities,
  labels,
}: {
  locale: Locale;
  q: string;
  specialite: string;
  ville: string;
  specialties: { label: string; value: string }[];
  cities: string[];
  labels: Labels;
}) {
  const router = useRouter();
  const base = `/${locale}/medecins`;
  const [query, setQuery] = useState(q);
  const [spec, setSpec] = useState(specialite);
  const [city, setCity] = useState(ville);

  const push = (nq: string, ns: string, nc: string) => {
    const p = new URLSearchParams();
    if (nq.trim()) p.set("q", nq.trim());
    if (ns) p.set("specialite", ns);
    if (nc) p.set("ville", nc);
    const qs = p.toString();
    router.push(qs ? `${base}?${qs}` : base);
  };

  const reset = () => {
    setQuery("");
    setSpec("");
    setCity("");
    router.push(base);
  };

  const fieldClass =
    "flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 dark:bg-white/5";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        push(query, spec, city);
      }}
      className="glass grid gap-3 rounded-2xl p-3 sm:grid-cols-[1fr_auto_auto_auto]"
    >
      <div className={fieldClass}>
        <Icon name="search" size={18} className="shrink-0 text-ink-faint" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.searchPlaceholder}
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
        />
      </div>

      <div className={fieldClass}>
        <Icon name="stethoscope" size={18} className="shrink-0 text-ink-faint" />
        <select
          value={spec}
          onChange={(e) => {
            setSpec(e.target.value);
            push(query, e.target.value, city);
          }}
          aria-label={labels.specialtyAll}
          className="w-full cursor-pointer bg-transparent text-sm text-ink outline-none"
        >
          <option value="">{labels.specialtyAll}</option>
          {specialties.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className={fieldClass}>
        <Icon name="mapPin" size={18} className="shrink-0 text-ink-faint" />
        <select
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            push(query, spec, e.target.value);
          }}
          aria-label={labels.cityAll}
          className="w-full cursor-pointer bg-transparent text-sm text-ink outline-none"
        >
          <option value="">{labels.cityAll}</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-glass transition-colors hover:bg-primary-600"
      >
        <Icon name="search" size={16} />
        <span className="sm:hidden">{labels.searchPlaceholder}</span>
        <span className="hidden sm:inline">OK</span>
      </button>

      {(query || spec || city) && (
        <button
          type="button"
          onClick={reset}
          className="text-xs font-medium text-ink-faint underline-offset-2 hover:text-primary hover:underline sm:col-span-4 sm:justify-self-start"
        >
          {labels.reset}
        </button>
      )}
    </form>
  );
}
