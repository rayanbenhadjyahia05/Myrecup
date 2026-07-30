import Icon from "@/components/Icon";
import PageHeading from "@/components/PageHeading";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function ProfilPage({
  params,
}: {
  params: { locale: Locale };
}) {
  const dict = getDictionary(params.locale);
  const p = dict.patient;
  const f = dict.profile.fields;

  const fields = [
    { label: f.fullName, value: p.fullName, icon: "user" },
    { label: f.email, value: p.email, icon: "message" },
    { label: f.phone, value: p.phone, icon: "bell" },
    { label: f.birthDate, value: p.birthDate, icon: "calendar" },
    { label: f.bloodType, value: p.bloodType, icon: "heart" },
    { label: f.ssn, value: p.ssn, icon: "folder" },
  ];

  return (
    <>
      <section className="glass animate-fade-in-up rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary dark:text-primary-300">
              <Icon name="user" size={28} />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-ink">{dict.patientNav.profile}</h1>
              <p className="text-sm text-ink-muted">{dict.profile.hint}</p>
            </div>
          </div>
          <button className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glass transition-colors hover:bg-primary-600">
            <Icon name="settings" size={18} />
            {dict.profile.editButton}
          </button>
        </div>
      </section>

      <section className="glass rounded-3xl p-6">
        <PageHeading icon="user" title={dict.profile.personalInfo} />
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label} className="panel flex items-center gap-3 rounded-2xl p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-300">
                <Icon name={field.icon} size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-ink-faint">{field.label}</p>
                <p
                  className={`truncate font-medium ${
                    field.value ? "text-ink" : "italic text-ink-faint"
                  }`}
                >
                  {field.value || dict.profile.notProvided}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl p-6">
        <button className="flex items-center gap-2 text-sm font-medium text-red-500 transition-colors hover:text-red-600">
          <Icon name="logout" size={18} className="rtl:-scale-x-100" />
          {dict.profile.logout}
        </button>
      </section>
    </>
  );
}
