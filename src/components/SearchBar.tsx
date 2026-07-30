"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import type { Locale } from "@/lib/i18n/config";

export default function SearchBar({
  locale,
  placeholder,
  cityAll,
  button,
  cities,
}: {
  locale: Locale;
  placeholder: string;
  cityAll: string;
  button: string;
  cities: string[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (city) params.set("ville", city);
    const suffix = params.toString() ? `?${params.toString()}` : "";
    router.push(`/${locale}/medecins${suffix}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass mt-8 flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 dark:bg-white/5">
        <Icon name="search" size={18} className="shrink-0 text-ink-faint" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
        />
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 dark:bg-white/5 sm:w-48">
        <Icon name="mapPin" size={18} className="shrink-0 text-ink-faint" />
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full cursor-pointer bg-transparent text-sm text-ink outline-none"
          aria-label={cityAll}
        >
          <option value="">{cityAll}</option>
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
        {button}
      </button>
    </form>
  );
}
