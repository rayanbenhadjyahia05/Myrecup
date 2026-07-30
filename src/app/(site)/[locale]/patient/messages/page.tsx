import Icon from "@/components/Icon";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function MessagesPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);
  const t = dict.messages;

  return (
    <>
      <section className="glass animate-fade-in-up rounded-3xl p-6">
        <PageHeading icon="message" title={t.title} subtitle={t.subtitle} />
      </section>

      <section className="glass rounded-3xl p-4 sm:p-6">
        {dict.messagesList.length > 0 ? (
          <div className="space-y-2">
            {dict.messagesList.map((m) => (
              <button
                key={`${m.from}-${m.date}`}
                className="panel flex w-full items-start gap-4 rounded-2xl p-4 text-start transition-colors hover:bg-primary-50 dark:hover:bg-white/10"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary dark:text-primary-300">
                  {m.from.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold text-ink">{m.from}</p>
                    <span className="shrink-0 text-xs text-ink-faint">{m.date}</span>
                  </div>
                  <p className="text-xs text-ink-faint">{m.specialty}</p>
                  <p className="mt-1 truncate text-sm text-ink-muted">{m.preview}</p>
                </div>
                {m.unread && (
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-mint" />
                )}
              </button>
            ))}
          </div>
        ) : (
          <EmptyState icon="message" title={t.empty.title} text={t.empty.text} />
        )}

        {/* Zone de composition */}
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-primary-50 px-4 py-2 dark:bg-white/5">
          <input
            type="text"
            placeholder={t.composePlaceholder}
            className="w-full bg-transparent py-2 text-sm text-ink outline-none placeholder:text-ink-faint"
          />
          <button
            aria-label={t.send}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary-600"
          >
            <Icon name="arrowRight" size={18} className="rtl:-scale-x-100" />
          </button>
        </div>
      </section>
    </>
  );
}
