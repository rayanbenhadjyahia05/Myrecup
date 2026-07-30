import Link from "next/link";
import Icon from "./Icon";

// État vide réutilisable — affiché quand aucune donnée réelle n'est disponible.
export default function EmptyState({
  icon,
  title,
  text,
  cta,
}: {
  icon: string;
  title: string;
  text: string;
  cta?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-300">
        <Icon name={icon} size={26} />
      </span>
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-1 text-sm text-ink-muted">{text}</p>
      </div>
      {cta && (
        <Link
          href={cta.href}
          className="mt-1 flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glass transition-colors hover:bg-primary-600"
        >
          {cta.label}
        </Link>
      )}
    </div>
  );
}
