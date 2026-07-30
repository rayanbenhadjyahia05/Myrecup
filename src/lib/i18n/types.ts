// Forme d'un dictionnaire de traduction — garantit que les 3 langues sont synchronisées.

export type StatusKind = "ok" | "warn" | "neutral";

export interface Dictionary {
  meta: { title: string; description: string };
  nav: { home: string; patientSpace: string };
  footer: { tagline: string };
  langLabel: string;

  home: {
    badge: string;
    heroLead: string;
    heroAccent: string;
    lead: string;
    search: { placeholder: string; cityAll: string; button: string };
    cities: string[];
    specialtiesTitle: string;
    howItWorks: {
      title: string;
      steps: { title: string; text: string }[];
    };
  };

  patientNav: {
    dashboard: string;
    appointments: string;
    messages: string;
    prescriptions: string;
    analyses: string;
    profile: string;
  };

  doctors: {
    navLabel: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    specialtyAll: string;
    cityAll: string;
    reset: string;
    count: string; // contient {count}
    book: string;
    available: string;
    unavailable: string;
    emptyTitle: string;
    emptyText: string;
    noResultsTitle: string;
    noResultsText: string;
  };

  sidebar: { title: string; mobileMenu: string };

  dashboard: {
    welcomeTitle: string;
    welcomeSub: string;
    noAppointment: string;
    tips: string;
    latestAnalyses: string;
    noAnalyses: string;
    quick: { book: string; messages: string; prescriptions: string; analyses: string };
  };

  appointments: {
    title: string;
    subtitle: string;
    newButton: string;
    searchPlaceholder: string;
    upcoming: string;
    empty: { title: string; text: string };
  };

  messages: {
    title: string;
    subtitle: string;
    composePlaceholder: string;
    send: string;
    empty: { title: string; text: string };
  };
  prescriptions: {
    title: string;
    subtitle: string;
    empty: { title: string; text: string };
  };
  analyses: {
    title: string;
    subtitle: string;
    empty: { title: string; text: string };
  };

  profile: {
    editButton: string;
    personalInfo: string;
    logout: string;
    hint: string;
    notProvided: string;
    fields: {
      fullName: string;
      email: string;
      phone: string;
      birthDate: string;
      bloodType: string;
      ssn: string;
    };
  };

  status: { confirmed: string; pending: string; active: string; done: string; normal: string; watch: string };

  // Catégories réelles (non fictives). `value` = libellé canonique (français)
  // servant de clé de filtre, aligné sur les données du back-office.
  specialties: { label: string; value: string; icon: string }[];
  // Conseils santé génériques (réels)
  healthTips: { title: string; text: string }[];

  // Données propres à l'utilisateur — vides tant qu'aucune source réelle n'est connectée
  patient: {
    firstName: string;
    fullName: string;
    email: string;
    phone: string;
    birthDate: string;
    bloodType: string;
    ssn: string;
  };
  appointmentsList: {
    doctor: string;
    specialty: string;
    date: string;
    time: string;
    status: "confirmed" | "pending";
  }[];
  messagesList: { from: string; specialty: string; preview: string; date: string; unread: boolean }[];
  prescriptionsList: { name: string; posology: string; doctor: string; date: string; active: boolean }[];
  analysesList: { name: string; result: string; date: string; status: "normal" | "watch" }[];
}
