import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import DoctorFilters from "@/components/DoctorFilters";
import EmptyState from "@/components/EmptyState";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { getDoctors } from "@/lib/store/doctors";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.doctors.title,
    description: dict.doctors.subtitle,
    alternates: { canonical: `/${params.locale}/medecins` },
  };
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || "";

export default async function MedecinsPage({
  params,
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: { q?: string | string[]; specialite?: string | string[]; ville?: string | string[] };
}) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const t = dict.doctors;

  const q = first(searchParams.q).toLowerCase();
  const specialite = first(searchParams.specialite);
  const ville = first(searchParams.ville);

  const all = await getDoctors();
  const doctors = all.filter(
    (d) =>
      (!q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)) &&
      (!specialite || d.specialty === specialite) &&
      (!ville || d.city === ville),
  );

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary-200/50 blur-3xl dark:bg-primary-500/10" />
        <div className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-mint-200/50 blur-3xl dark:bg-mint-500/10" />
      </div>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t.title}</h1>
          <p className="mx-auto mt-3 max-w-xl text-ink-muted">{t.subtitle}</p>
        </div>

        <div className="mt-8">
          <DoctorFilters
            locale={locale}
            q={first(searchParams.q)}
            specialite={specialite}
            ville={ville}
            specialties={dict.specialties.map((s) => ({ label: s.label, value: s.value }))}
            cities={dict.home.cities}
            labels={{
              searchPlaceholder: t.searchPlaceholder,
              specialtyAll: t.specialtyAll,
              cityAll: t.cityAll,
              reset: t.reset,
            }}
          />
        </div>

        {all.length === 0 ? (
          <div className="glass mt-6 rounded-3xl">
            <EmptyState icon="stethoscope" title={t.emptyTitle} text={t.emptyText} />
          </div>
        ) : doctors.length === 0 ? (
          <div className="glass mt-6 rounded-3xl">
            <EmptyState icon="search" title={t.noResultsTitle} text={t.noResultsText} />
          </div>
        ) : (
          <>
            <p className="mt-6 text-sm font-medium text-ink-muted">
              {t.count.replace("{count}", String(doctors.length))}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.map((d) => (
                <div key={d.id} className="glass flex flex-col gap-4 rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-300">
                      <Icon name="stethoscope" size={22} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{d.name}</p>
                      <p className="truncate text-sm text-ink-muted">{d.specialty}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sm text-ink-muted">
                      <Icon name="mapPin" size={15} className="text-ink-faint" />
                      {d.city}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        d.available
                          ? "bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300"
                          : "bg-primary-100 text-primary-700 dark:bg-white/10 dark:text-ink-muted"
                      }`}
                    >
                      {d.available ? t.available : t.unavailable}
                    </span>
                  </div>
                  <Link
                    href={`/${locale}/patient/rendez-vous`}
                    aria-disabled={!d.available}
                    className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      d.available
                        ? "bg-primary text-white hover:bg-primary-600"
                        : "pointer-events-none bg-primary-50 text-ink-faint dark:bg-white/5"
                    }`}
                  >
                    <Icon name="calendar" size={16} />
                    {t.book}
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
