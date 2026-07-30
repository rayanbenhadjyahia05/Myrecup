import { defaultLocale, type Locale } from "./config";
import type { Dictionary } from "./types";
import { fr } from "./dict/fr";
import { ar } from "./dict/ar";
import { en } from "./dict/en";

const dictionaries: Record<Locale, Dictionary> = { fr, ar, en };

// Repli sur la langue par défaut si la locale est inconnue/indéfinie
// (évite un crash lors des pré-chargements internes de Next).
export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale] ?? dictionaries[defaultLocale];
