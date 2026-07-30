import Icon from "@/components/Icon";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function RendezVousPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);
  const t = dict.appointments;

  return (
    <>
      <section className="glass animate-fade-in-up rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <PageHeading icon="calendar" title={t.title} subtitle={t.subtitle} />
          <button className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glass transition-colors hover:bg-primary-600">
            <Icon name="plus" size={18} />
            {t.newButton}
          </button>
        </div>

        {/* Recherche par spécialité */}
        <div className="mt-6">
          <div className="flex items-center gap-2 rounded-2xl bg-primary-50 px-4 py-3 dark:bg-white/5">
            <Icon name="search" size={18} className="text-ink-faint" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {dict.specialties.map((s) => (
              <button
                key={s.label}
                className="panel flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center text-xs font-medium text-ink-muted transition-colors hover:text-primary"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100 text-mint-600 dark:bg-mint-500/15 dark:text-mint-300">
                  <Icon name={s.icon} size={20} />
                </span>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Prochains rendez-vous */}
      <section className="glass rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-ink">{t.upcoming}</h2>
        {dict.appointmentsList.length > 0 ? (
          <div className="mt-4 space-y-3">
            {dict.appointmentsList.map((a) => (
              <div
                key={`${a.doctor}-${a.date}`}
                className="panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-300">
                    <Icon name="stethoscope" size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{a.doctor}</p>
                    <p className="text-sm text-ink-muted">{a.specialty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-end">
                    <p className="text-sm font-medium text-ink">{a.date}</p>
                    <p className="flex items-center justify-end gap-1 text-xs text-ink-faint">
                      <Icon name="clock" size={12} />
                      {a.time}
                    </p>
                  </div>
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                      a.status === "confirmed"
                        ? "bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                    }`}
                  >
                    {a.status === "confirmed" ? dict.status.confirmed : dict.status.pending}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState icon="calendar" title={t.empty.title} text={t.empty.text} />
        )}
      </section>
    </>
  );
}
