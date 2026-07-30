// Structure de navigation de l'espace patient.
// Les libellés sont traduits via les dictionnaires (src/lib/i18n) ;
// ici on ne garde que la structure (segment d'URL + icône + clé de traduction).

import type { Dictionary } from "./i18n/types";

export const patientNavItems: {
  key: keyof Dictionary["patientNav"];
  segment: string;
  icon: string;
}[] = [
  { key: "dashboard", segment: "", icon: "dashboard" },
  { key: "appointments", segment: "/rendez-vous", icon: "calendar" },
  { key: "messages", segment: "/messages", icon: "message" },
  { key: "prescriptions", segment: "/ordonnances", icon: "pill" },
  { key: "analyses", segment: "/analyses", icon: "flask" },
  { key: "profile", segment: "/profil", icon: "user" },
];
