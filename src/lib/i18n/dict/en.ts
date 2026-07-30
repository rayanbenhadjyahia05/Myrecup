import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Sa7ti — Your health, simplified",
    description:
      "Sa7ti, the app that simplifies your healthcare journey: appointments, tracking and patient space all in one place.",
  },
  nav: { home: "Home", patientSpace: "Patient space" },
  footer: { tagline: "Your health, simplified." },
  langLabel: "Language",

  home: {
    badge: "Your health, simplified",
    heroLead: "Manage your healthcare journey,",
    heroAccent: "with complete peace of mind",
    lead: "Sa7ti brings your appointments, results and care team together in a clear, secure interface.",
    search: {
      placeholder: "Doctor name or specialty",
      cityAll: "All cities",
      button: "Search",
    },
    cities: ["Tunis", "Sfax", "Sousse", "Ariana", "Nabeul", "Monastir"],
    specialtiesTitle: "Popular specialties",
    howItWorks: {
      title: "How it works",
      steps: [
        { title: "Search", text: "Find the right practitioner by specialty and city." },
        { title: "Book", text: "Pick a slot that suits you in just a few clicks." },
        { title: "Consult", text: "Appointment confirmed, follow-up and documents in your space." },
      ],
    },
  },

  doctors: {
    navLabel: "Our doctors",
    title: "Find your doctor",
    subtitle: "Search a practitioner by name, specialty or city.",
    searchPlaceholder: "Doctor name or specialty",
    specialtyAll: "All specialties",
    cityAll: "All cities",
    reset: "Reset",
    count: "{count} doctor(s)",
    book: "Book an appointment",
    available: "Available",
    unavailable: "Unavailable",
    emptyTitle: "No doctors yet",
    emptyText: "Doctors added from the back office will appear here.",
    noResultsTitle: "No results",
    noResultsText: "Try broadening your search.",
  },

  patientNav: {
    dashboard: "Dashboard",
    appointments: "Appointments",
    messages: "Messages",
    prescriptions: "Prescriptions",
    analyses: "Lab results",
    profile: "Profile",
  },

  sidebar: { title: "Patient space", mobileMenu: "Patient space menu" },

  dashboard: {
    welcomeTitle: "Welcome to Sa7ti",
    welcomeSub: "Your health space, ready for your information.",
    noAppointment: "No upcoming appointments.",
    tips: "Health tips",
    latestAnalyses: "Latest lab results",
    noAnalyses: "No lab results yet.",
    quick: {
      book: "Book",
      messages: "Messages",
      prescriptions: "Prescriptions",
      analyses: "Lab results",
    },
  },

  appointments: {
    title: "Appointments",
    subtitle: "Manage your consultations and book a slot.",
    newButton: "New appointment",
    searchPlaceholder: "Search for a practitioner or specialty…",
    upcoming: "Your upcoming appointments",
    empty: {
      title: "No appointments",
      text: "Your upcoming appointments will appear here.",
    },
  },

  messages: {
    title: "Messages",
    subtitle: "Talk to your care team securely.",
    composePlaceholder: "Write a message…",
    send: "Send",
    empty: {
      title: "No messages",
      text: "Your conversations with your care team will appear here.",
    },
  },
  prescriptions: {
    title: "Prescriptions",
    subtitle: "Find your current and past treatments.",
    empty: {
      title: "No prescriptions",
      text: "Your prescriptions will appear here.",
    },
  },
  analyses: {
    title: "Lab results",
    subtitle: "Your lab results, clear and accessible.",
    empty: {
      title: "No lab results",
      text: "Your lab results will appear here.",
    },
  },

  profile: {
    editButton: "Complete my profile",
    personalInfo: "Personal information",
    logout: "Sign out",
    hint: "Complete your profile to personalize your space.",
    notProvided: "Not provided",
    fields: {
      fullName: "Full name",
      email: "Email address",
      phone: "Phone",
      birthDate: "Date of birth",
      bloodType: "Blood type",
      ssn: "Social security number",
    },
  },

  status: {
    confirmed: "confirmed",
    pending: "pending",
    active: "Active",
    done: "Completed",
    normal: "Normal",
    watch: "Monitor",
  },

  specialties: [
    { label: "General medicine", value: "Médecine générale", icon: "stethoscope" },
    { label: "Cardiology", value: "Cardiologie", icon: "heart" },
    { label: "Dermatology", value: "Dermatologie", icon: "activity" },
    { label: "Pediatrics", value: "Pédiatrie", icon: "user" },
    { label: "Gynecology", value: "Gynécologie", icon: "heart" },
    { label: "Ophthalmology", value: "Ophtalmologie", icon: "activity" },
  ],
  healthTips: [
    { title: "Stay hydrated", text: "Drink enough water to support your energy and focus." },
    { title: "Move every hour", text: "Stand up and stretch briefly to keep your body active." },
    { title: "Eat more vegetables", text: "Add vegetables to every meal for better nutrition." },
  ],

  patient: { firstName: "", fullName: "", email: "", phone: "", birthDate: "", bloodType: "", ssn: "" },
  appointmentsList: [],
  messagesList: [],
  prescriptionsList: [],
  analysesList: [],
};
