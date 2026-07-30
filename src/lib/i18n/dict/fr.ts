import type { Dictionary } from "../types";

export const fr: Dictionary = {
  meta: {
    title: "Sa7ti — Votre santé, simplifiée",
    description:
      "Sa7ti, l'application qui simplifie votre parcours de santé : rendez-vous, suivi et espace patient réunis au même endroit.",
  },
  nav: { home: "Accueil", patientSpace: "Espace patient" },
  footer: { tagline: "Votre santé, simplifiée." },
  langLabel: "Langue",

  home: {
    badge: "Votre santé, simplifiée",
    heroLead: "Gérez votre parcours de santé,",
    heroAccent: "en toute sérénité",
    lead: "Sa7ti réunit vos rendez-vous, vos résultats et votre équipe soignante dans une interface claire et sécurisée.",
    search: {
      placeholder: "Nom du médecin ou spécialité",
      cityAll: "Toutes les villes",
      button: "Rechercher",
    },
    cities: ["Tunis", "Sfax", "Sousse", "Ariana", "Nabeul", "Monastir"],
    specialtiesTitle: "Spécialités populaires",
    howItWorks: {
      title: "Comment ça marche",
      steps: [
        { title: "Cherchez", text: "Trouvez le bon praticien par spécialité et par ville." },
        { title: "Réservez", text: "Choisissez un créneau qui vous convient en quelques clics." },
        { title: "Consultez", text: "Rendez-vous confirmé, suivi et documents dans votre espace." },
      ],
    },
  },

  doctors: {
    navLabel: "Nos médecins",
    title: "Trouvez votre médecin",
    subtitle: "Recherchez un praticien par nom, spécialité ou ville.",
    searchPlaceholder: "Nom du médecin ou spécialité",
    specialtyAll: "Toutes les spécialités",
    cityAll: "Toutes les villes",
    reset: "Réinitialiser",
    count: "{count} médecin(s)",
    book: "Prendre rendez-vous",
    available: "Disponible",
    unavailable: "Indisponible",
    emptyTitle: "Aucun médecin pour le moment",
    emptyText: "Les médecins ajoutés depuis le back-office apparaîtront ici.",
    noResultsTitle: "Aucun résultat",
    noResultsText: "Essayez d'élargir votre recherche.",
  },

  patientNav: {
    dashboard: "Tableau de bord",
    appointments: "Rendez-vous",
    messages: "Messages",
    prescriptions: "Ordonnances",
    analyses: "Analyses",
    profile: "Profil",
  },

  sidebar: { title: "Espace patient", mobileMenu: "Menu de l'espace patient" },

  dashboard: {
    welcomeTitle: "Bienvenue sur Sa7ti",
    welcomeSub: "Votre espace santé, prêt à accueillir vos informations.",
    noAppointment: "Aucun rendez-vous à venir.",
    tips: "Conseils santé",
    latestAnalyses: "Dernières analyses",
    noAnalyses: "Aucune analyse pour le moment.",
    quick: {
      book: "Prendre RDV",
      messages: "Messages",
      prescriptions: "Ordonnances",
      analyses: "Analyses",
    },
  },

  appointments: {
    title: "Rendez-vous",
    subtitle: "Gérez vos consultations et réservez un créneau.",
    newButton: "Nouveau rendez-vous",
    searchPlaceholder: "Rechercher un praticien ou une spécialité…",
    upcoming: "Vos prochains rendez-vous",
    empty: {
      title: "Aucun rendez-vous",
      text: "Vos rendez-vous à venir s'afficheront ici.",
    },
  },

  messages: {
    title: "Messages",
    subtitle: "Échangez avec votre équipe soignante en toute sécurité.",
    composePlaceholder: "Écrire un message…",
    send: "Envoyer",
    empty: {
      title: "Aucun message",
      text: "Vos échanges avec votre équipe soignante s'afficheront ici.",
    },
  },
  prescriptions: {
    title: "Ordonnances",
    subtitle: "Retrouvez vos traitements en cours et passés.",
    empty: {
      title: "Aucune ordonnance",
      text: "Vos ordonnances s'afficheront ici.",
    },
  },
  analyses: {
    title: "Analyses",
    subtitle: "Vos résultats de laboratoire, clairs et accessibles.",
    empty: {
      title: "Aucune analyse",
      text: "Vos résultats de laboratoire s'afficheront ici.",
    },
  },

  profile: {
    editButton: "Compléter mon profil",
    personalInfo: "Informations personnelles",
    logout: "Se déconnecter",
    hint: "Complétez votre profil pour personnaliser votre espace.",
    notProvided: "Non renseigné",
    fields: {
      fullName: "Nom complet",
      email: "Adresse e-mail",
      phone: "Téléphone",
      birthDate: "Date de naissance",
      bloodType: "Groupe sanguin",
      ssn: "N° de sécurité sociale",
    },
  },

  status: {
    confirmed: "confirmé",
    pending: "en attente",
    active: "En cours",
    done: "Terminé",
    normal: "Normal",
    watch: "À surveiller",
  },

  specialties: [
    { label: "Médecine générale", value: "Médecine générale", icon: "stethoscope" },
    { label: "Cardiologie", value: "Cardiologie", icon: "heart" },
    { label: "Dermatologie", value: "Dermatologie", icon: "activity" },
    { label: "Pédiatrie", value: "Pédiatrie", icon: "user" },
    { label: "Gynécologie", value: "Gynécologie", icon: "heart" },
    { label: "Ophtalmologie", value: "Ophtalmologie", icon: "activity" },
  ],
  healthTips: [
    { title: "Restez hydraté", text: "Buvez suffisamment d'eau pour soutenir votre énergie et votre concentration." },
    { title: "Bougez chaque heure", text: "Levez-vous et étirez-vous brièvement pour garder votre corps actif." },
    { title: "Mangez plus de légumes", text: "Ajoutez des légumes à chaque repas pour une meilleure nutrition." },
  ],

  patient: { firstName: "", fullName: "", email: "", phone: "", birthDate: "", bloodType: "", ssn: "" },
  appointmentsList: [],
  messagesList: [],
  prescriptionsList: [],
  analysesList: [],
};
