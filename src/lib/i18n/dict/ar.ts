import type { Dictionary } from "../types";

// Arabe tunisien (تونسي). Les termes médicaux restent proches de l'arabe standard
// pour rester clairs ; les tournures sont en dialecte tunisien.
export const ar: Dictionary = {
  meta: {
    title: "صحتي — صحّتك بكل بساطة",
    description:
      "صحتي، التطبيق اللي يسهّللك مسار صحّتك: المواعيد، المتابعة وفضاء المريض الكل في بلاصة وحدة.",
  },
  nav: { home: "الرئيسية", patientSpace: "فضاء المريض" },
  footer: { tagline: "صحّتك بكل بساطة." },
  langLabel: "اللغة",

  home: {
    badge: "صحّتك بكل بساطة",
    heroLead: "سيّر مسار صحّتك،",
    heroAccent: "بكل ارتياح",
    lead: "صحتي تجمّعلك المواعيد، النتائج والفريق الطبي متاعك في واجهة واضحة وآمنة.",
    search: {
      placeholder: "اسم الطبيب ولا الاختصاص",
      cityAll: "الكل المدن",
      button: "لوّج",
    },
    cities: ["Tunis", "Sfax", "Sousse", "Ariana", "Nabeul", "Monastir"],
    specialtiesTitle: "الاختصاصات الشائعة",
    howItWorks: {
      title: "كيفاش تخدم",
      steps: [
        { title: "لوّج", text: "الڨي الطبيب المناسب حسب الاختصاص والمدينة." },
        { title: "احجز", text: "اختار الوقت اللي يناسبك في كم نقرة." },
        { title: "تفحّص", text: "الموعد مؤكّد، والمتابعة والوثائق في فضائك." },
      ],
    },
  },

  doctors: {
    navLabel: "أطباؤنا",
    title: "الڨي طبيبك",
    subtitle: "لوّج على طبيب بالاسم، الاختصاص ولا المدينة.",
    searchPlaceholder: "اسم الطبيب ولا الاختصاص",
    specialtyAll: "كل الاختصاصات",
    cityAll: "الكل المدن",
    reset: "إعادة",
    count: "{count} طبيب",
    book: "احجز موعد",
    available: "متوفّر",
    unavailable: "غير متوفّر",
    emptyTitle: "ما فماش أطباء توّا",
    emptyText: "الأطباء اللي تزيدهم من الباك أوفيس باش يبانو هوني.",
    noResultsTitle: "ما فماش نتائج",
    noResultsText: "جرّب توسّع البحث متاعك.",
  },

  patientNav: {
    dashboard: "لوحة القيادة",
    appointments: "المواعيد",
    messages: "الرسائل",
    prescriptions: "الوصفات الطبية",
    analyses: "التحاليل",
    profile: "الملف الشخصي",
  },

  sidebar: { title: "فضاء المريض", mobileMenu: "قائمة فضاء المريض" },

  dashboard: {
    welcomeTitle: "مرحبا بيك في صحتي",
    welcomeSub: "فضاؤك الصحي، مستنّي معلوماتك.",
    noAppointment: "ما فماش مواعيد جاية.",
    tips: "نصائح صحية",
    latestAnalyses: "آخر التحاليل",
    noAnalyses: "ما فماش تحاليل توّا.",
    quick: {
      book: "احجز موعد",
      messages: "الرسائل",
      prescriptions: "الوصفات",
      analyses: "التحاليل",
    },
  },

  appointments: {
    title: "المواعيد",
    subtitle: "سيّر الفحوصات متاعك واحجز موعد.",
    newButton: "موعد جديد",
    searchPlaceholder: "لوّج على طبيب ولا اختصاص…",
    upcoming: "المواعيد الجاية متاعك",
    empty: {
      title: "ما فماش مواعيد",
      text: "المواعيد الجاية متاعك باش تبان هوني.",
    },
  },

  messages: {
    title: "الرسائل",
    subtitle: "تحدّث مع الفريق الطبي متاعك بكل أمان.",
    composePlaceholder: "اكتب رسالة…",
    send: "إرسال",
    empty: {
      title: "ما فماش رسائل",
      text: "المراسلات متاعك مع الفريق الطبي باش تبان هوني.",
    },
  },
  prescriptions: {
    title: "الوصفات الطبية",
    subtitle: "الڨي العلاجات متاعك الحالية والفايتة.",
    empty: {
      title: "ما فماش وصفات",
      text: "الوصفات متاعك باش تبان هوني.",
    },
  },
  analyses: {
    title: "التحاليل",
    subtitle: "نتائج المخبر متاعك، واضحة وسهلة.",
    empty: {
      title: "ما فماش تحاليل",
      text: "نتائج المخبر متاعك باش تبان هوني.",
    },
  },

  profile: {
    editButton: "كمّل ملفك",
    personalInfo: "المعلومات الشخصية",
    logout: "تسجيل الخروج",
    hint: "كمّل ملفك باش تخصّص فضاؤك.",
    notProvided: "غير مذكور",
    fields: {
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      birthDate: "تاريخ الميلاد",
      bloodType: "فصيلة الدم",
      ssn: "رقم الضمان الاجتماعي",
    },
  },

  status: {
    confirmed: "مؤكّد",
    pending: "في الانتظار",
    active: "جاري",
    done: "منتهي",
    normal: "عادي",
    watch: "يتراقب",
  },

  specialties: [
    { label: "طب عام", value: "Médecine générale", icon: "stethoscope" },
    { label: "أمراض القلب", value: "Cardiologie", icon: "heart" },
    { label: "أمراض الجلد", value: "Dermatologie", icon: "activity" },
    { label: "طب الأطفال", value: "Pédiatrie", icon: "user" },
    { label: "أمراض النساء", value: "Gynécologie", icon: "heart" },
    { label: "طب العيون", value: "Ophtalmologie", icon: "activity" },
  ],
  healthTips: [
    { title: "اشرب ماء برشا", text: "اشرب ماء بالقدر الكافي باش تحافظ على طاقتك وتركيزك." },
    { title: "تحرّك كل ساعة", text: "قوم وتمدّد شويّة باش يبقى جسمك نشيط." },
    { title: "كول خضرة أكثر", text: "زيد خضرة في كل وجبة باش تتغذّى مليح." },
  ],

  patient: { firstName: "", fullName: "", email: "", phone: "", birthDate: "", bloodType: "", ssn: "" },
  appointmentsList: [],
  messagesList: [],
  prescriptionsList: [],
  analysesList: [],
};
