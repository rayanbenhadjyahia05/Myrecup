import Link from "next/link";
import Logo from "@/components/Logo";

// Page 404 du site public (rendue dans la mise en page multilingue).
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <Logo markSize={56} showText={false} />
      <div>
        <p className="text-6xl font-bold text-primary dark:text-primary-300">404</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Page introuvable</h1>
        <p className="mt-2 text-ink-muted">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
      </div>
      <Link
        href="/"
        className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-glass transition-colors hover:bg-primary-600"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
