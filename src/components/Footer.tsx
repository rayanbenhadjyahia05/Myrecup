import type { Dictionary } from "@/lib/i18n/types";
import Logo from "./Logo";

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-line glass">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm sm:flex-row sm:px-6">
        <Logo markSize={28} textClass="text-lg" />
        <p className="text-ink-muted">
          © {new Date().getFullYear()} Sa7ti — {dict.footer.tagline}
        </p>
      </div>
    </footer>
  );
}
