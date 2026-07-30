import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDoctors, addDoctor, type DoctorInput } from "@/lib/store/doctors";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function requireAdmin(): Promise<boolean> {
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
}

export async function GET() {
  const doctors = await getDoctors();
  return NextResponse.json(doctors);
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const input = validate(body);
  if (!input) {
    return NextResponse.json(
      { error: "Le nom, la spécialité et la ville sont obligatoires." },
      { status: 400 },
    );
  }
  const doctor = await addDoctor(input);
  return NextResponse.json(doctor, { status: 201 });
}

// Valide et normalise les données reçues.
function validate(body: unknown): DoctorInput | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim() : "";
  const specialty = typeof b.specialty === "string" ? b.specialty.trim() : "";
  const city = typeof b.city === "string" ? b.city.trim() : "";
  if (!name || !specialty || !city) return null;
  return { name, specialty, city, available: b.available !== false };
}
