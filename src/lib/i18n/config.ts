// Configuration de l'internationalisation (i18n).

export const locales = ["fr", "ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

// Langues écrites de droite à gauche
export const rtlLocales: Locale[] = ["ar"];

export const isRtl = (locale: Locale) => rtlLocales.includes(locale);

// Noms affichés dans le sélecteur de langue
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  ar: "العربية",
  en: "English",
};

// Étiquette courte pour le bouton
export const localeShort: Record<Locale, string> = {
  fr: "FR",
  ar: "ع",
  en: "EN",
};
