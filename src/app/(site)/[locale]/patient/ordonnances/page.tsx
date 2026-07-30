import Icon from "@/components/Icon";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function OrdonnancesPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);
  const t = dict.prescriptions;

  return (
    <>
      <section className="glass animate-fade-in-up rounded-3xl p-6">
        <PageHeading icon="pill" title={t.title} subtitle={t.subtitle} />
      </section>

      <section className="glass rounded-3xl p-6">
        {dict.prescriptionsList.length > 0 ? (
          <div className="space-y-3">
            {dict.prescriptionsList.map((p) => (
              <div
                key={`${p.name}-${p.date}`}
                className="panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-100 text-mint-600 dark:bg-mint-500/15 dark:text-mint-300">
                    <Icon name="pill" size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-sm text-ink-muted">{p.posology}</p>
                    <p className="mt-0.5 text-xs text-ink-faint">
                      {p.doctor} · {p.date}
                    </p>
                  </div>
                </div>
                <span
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                    p.active
                      ? "bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300"
                      : "bg-primary-100 text-primary-700 dark:bg-white/10 dark:text-ink-muted"
                  }`}
                >
                  {p.active ? dict.status.active : dict.status.done}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState icon="pill" title={t.empty.title} text={t.empty.text} />
        )}
      </section>
    </>
  );
}
