import Icon from "@/components/Icon";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function AnalysesPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);
  const t = dict.analyses;

  return (
    <>
      <section className="glass animate-fade-in-up rounded-3xl p-6">
        <PageHeading icon="flask" title={t.title} subtitle={t.subtitle} />
      </section>

      <section className="glass rounded-3xl p-6">
        {dict.analysesList.length > 0 ? (
          <div className="space-y-3">
            {dict.analysesList.map((a) => {
              const ok = a.status === "normal";
              return (
                <div
                  key={a.name}
                  className="panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        ok
                          ? "bg-mint-100 text-mint-600 dark:bg-mint-500/15 dark:text-mint-300"
                          : "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300"
                      }`}
                    >
                      <Icon name={ok ? "check" : "activity"} size={20} />
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{a.name}</p>
                      <p className="text-xs text-ink-faint">{a.date}</p>
                    </div>
                  </div>
                  <div className="text-end">
                    <p className="font-semibold text-ink">{a.result}</p>
                    <p
                      className={`text-xs font-medium ${
                        ok
                          ? "text-mint-600 dark:text-mint-400"
                          : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {ok ? dict.status.normal : dict.status.watch}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState icon="flask" title={t.empty.title} text={t.empty.text} />
        )}
      </section>
    </>
  );
}
