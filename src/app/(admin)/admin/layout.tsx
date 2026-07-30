import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "../../globals.css";
import ThemeScript from "@/components/ThemeScript";
import Icon from "@/components/Icon";
import AdminLogout from "@/components/admin/AdminLogout";
import Logo from "@/components/Logo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Sa7ti — Back-office",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-screen flex-col bg-bg font-sans antialiased">
        <header className="border-b border-line glass">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2">
              <Logo markSize={34} textClass="text-lg" />
              <span className="rounded-md bg-primary-50 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary dark:bg-white/10 dark:text-primary-200">
                Back-office
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href="/fr"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
              >
                <Icon name="arrowRight" size={16} className="-scale-x-100" />
                <span className="hidden sm:inline">Retour au site</span>
              </Link>
              <AdminLogout />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
      </body>
    </html>
  );
}
