import Link from "next/link";
import Icon from "@/components/Icon";
import EmptyState from "@/components/EmptyState";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function PatientDashboard({
  params,
}: {
  params: { locale: Locale };
}) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const t = dict.dashboard;
  const base = `/${locale}/patient`;

  const quickActions = [
    { label: t.quick.book, icon: "calendar", href: `${base}/rendez-vous` },
    { label: t.quick.messages, icon: "message", href: `${base}/messages` },
    { label: t.quick.prescriptions, icon: "pill", href: `${base}/ordonnances` },
    { label: t.quick.analyses, icon: "flask", href: `${base}/analyses` },
  ];

  return (
    <>
      {/* Carte de bienvenue */}
      <section className="glass animate-fade-in-up rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-ink">{t.welcomeTitle}</h1>
            <p className="mt-1 text-sm text-ink-muted">{t.welcomeSub}</p>
          </div>
          <div className="rounded-2xl bg-primary-50 px-4 py-3 dark:bg-primary-900/40">
            <p className="text-xs text-ink-muted">{dict.patientNav.appointments}</p>
            <p className="font-semibold text-primary dark:text-primary-200">
              {t.noAppointment}
            </p>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="panel flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center text-xs font-medium text-ink-muted transition-colors hover:text-primary"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-300">
                <Icon name={action.icon} size={20} />
              </span>
              {action.label}
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Conseils santé */}
        <section className="glass rounded-3xl p-6">
          <div className="flex items-center gap-2">
            <Icon name="heart" size={20} className="text-mint-500" />
            <h2 className="text-lg font-semibold text-ink">{t.tips}</h2>
          </div>
          <div className="mt-4 space-y-3">
            {dict.healthTips.map((tip) => (
              <div key={tip.title} className="panel rounded-2xl p-4">
                <p className="font-semibold text-mint-600 dark:text-mint-400">{tip.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{tip.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dernières analyses */}
        <section className="glass rounded-3xl p-6">
          <div className="flex items-center gap-2">
            <Icon name="activity" size={20} className="text-primary dark:text-primary-300" />
            <h2 className="text-lg font-semibold text-ink">{t.latestAnalyses}</h2>
          </div>
          {dict.analysesList.length > 0 ? (
            <div className="mt-4 space-y-3">
              {dict.analysesList.map((item) => (
                <div key={item.name} className="panel flex items-center justify-between rounded-2xl p-4">
                  <div>
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    <p className="text-xs text-ink-faint">{item.date}</p>
                  </div>
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "normal"
                        ? "bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                    }`}
                  >
                    {item.result}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon="flask" title={t.noAnalyses} text={dict.analyses.empty.text} />
          )}
        </section>
      </div>
    </>
  );
}
