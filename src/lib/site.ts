// Configuration globale du site.
// Définir NEXT_PUBLIC_SITE_URL (ex. https://sa7ti.tn) avant la mise en ligne.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sa7ti.tn"
).replace(/\/$/, "");

export const siteName = "Sa7ti";
