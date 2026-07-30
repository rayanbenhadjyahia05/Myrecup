import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";

// Chemins publics (le back-office /admin est volontairement exclu).
const paths = [
  "",
  "/medecins",
  "/patient",
  "/patient/rendez-vous",
  "/patient/messages",
  "/patient/ordonnances",
  "/patient/analyses",
  "/patient/profil",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    const languages = Object.fromEntries(
      locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
    );
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" || path === "/medecins" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/medecins" ? 0.9 : 0.6,
        alternates: { languages },
      });
    }
  }
  return entries;
}
