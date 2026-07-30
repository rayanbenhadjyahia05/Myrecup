// Authentification simple du back-office (un seul administrateur).
//
// Session = cookie signé (HMAC-SHA256) via Web Crypto, compatible à la fois
// avec le middleware (runtime Edge) et les routes API (runtime Node).
//
// ⚠️ En production, définir ADMIN_PASSWORD et ADMIN_SESSION_SECRET dans les
// variables d'environnement (voir .env.local.example). Les valeurs par défaut
// ci-dessous ne servent qu'au développement local.

export const SESSION_COOKIE = "sa7ti_admin";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 jours

export const getAdminPassword = () =>
  process.env.ADMIN_PASSWORD || "sa7ti2026";
const getSecret = () =>
  process.env.ADMIN_SESSION_SECRET || "sa7ti-dev-secret-a-changer";

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function encodePayload(obj: unknown): string {
  return toBase64Url(encoder.encode(JSON.stringify(obj)));
}

function decodePayload(data: string): unknown {
  const b64 = data.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(b64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function hmac(data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return toBase64Url(new Uint8Array(signature));
}

// Comparaison à temps constant (évite les attaques temporelles)
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

export async function checkPassword(input: string): Promise<boolean> {
  // On compare les empreintes HMAC (longueur constante) plutôt que les mots de passe bruts.
  const [inputHash, expectedHash] = await Promise.all([
    hmac(input),
    hmac(getAdminPassword()),
  ]);
  return safeEqual(inputHash, expectedHash);
}

export async function createSessionToken(): Promise<string> {
  const payload = encodePayload({ role: "admin", exp: Date.now() + SESSION_TTL_MS });
  const signature = await hmac(payload);
  return `${payload}.${signature}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = await hmac(payload);
  if (!safeEqual(signature, expected)) return false;
  try {
    const data = decodePayload(payload) as { role?: string; exp?: number };
    return data.role === "admin" && typeof data.exp === "number" && data.exp > Date.now();
  } catch {
    return false;
  }
}

export const sessionCookieMaxAge = SESSION_TTL_MS / 1000;
