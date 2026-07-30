import PatientSidebar from "@/components/PatientSidebar";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function PatientLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);

  return (
    <div className="relative overflow-hidden">
      {/* Dégradé décoratif */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl dark:bg-primary-500/10" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-mint-200/40 blur-3xl dark:bg-mint-500/10" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <PatientSidebar locale={params.locale} dict={dict} />
          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
