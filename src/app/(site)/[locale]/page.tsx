import Link from "next/link";
import Icon from "@/components/Icon";
import SearchBar from "@/components/SearchBar";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

const stepIcons = ["search", "calendar", "check"];

export default function Home({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const t = dict.home;

  return (
    <div className="relative overflow-hidden">
      {/* Dégradé décoratif */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary-200/50 blur-3xl dark:bg-primary-500/10" />
        <div className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-mint-200/50 blur-3xl dark:bg-mint-500/10" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 pb-6 pt-16 text-center sm:px-6 sm:pt-24">
        <span className="inline-flex animate-fade-in-up items-center gap-2 rounded-full bg-mint-100 px-3 py-1 text-sm font-medium text-mint-700 dark:bg-mint-500/15 dark:text-mint-300">
          <span className="h-2 w-2 rounded-full bg-mint" />
          {t.badge}
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {t.heroLead}{" "}
          <span className="text-primary dark:text-primary-300">{t.heroAccent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-muted">{t.lead}</p>

        <SearchBar
          locale={locale}
          placeholder={t.search.placeholder}
          cityAll={t.search.cityAll}
          button={t.search.button}
          cities={t.cities}
        />
      </section>

      {/* Spécialités populaires */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h2 className="mb-6 text-center text-2xl font-bold text-ink">
          {t.specialtiesTitle}
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {dict.specialties.map((s) => (
            <Link
              key={s.value}
              href={`/${locale}/medecins?specialite=${encodeURIComponent(s.value)}`}
              className="glass flex flex-col items-center gap-3 rounded-2xl p-5 text-center transition-transform hover:-translate-y-1"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-300">
                <Icon name={s.icon} size={26} />
              </span>
              <span className="text-sm font-semibold text-ink">{s.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:pb-20">
        <h2 className="mb-8 text-center text-2xl font-bold text-ink">
          {t.howItWorks.title}
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {t.howItWorks.steps.map((step, i) => (
            <div key={step.title} className="glass relative rounded-2xl p-6 text-center">
              <span className="absolute end-4 top-4 text-4xl font-bold text-primary/10 dark:text-white/10">
                {i + 1}
              </span>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-100 text-mint-600 dark:bg-mint-500/15 dark:text-mint-300">
                <Icon name={stepIcons[i]} size={26} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
