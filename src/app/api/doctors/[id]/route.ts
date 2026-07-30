import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { updateDoctor, deleteDoctor, type DoctorInput } from "@/lib/store/doctors";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function requireAdmin(): Promise<boolean> {
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const b = body as Record<string, unknown>;
  const input: Partial<DoctorInput> = {};
  if (typeof b.name === "string") input.name = b.name.trim();
  if (typeof b.specialty === "string") input.specialty = b.specialty.trim();
  if (typeof b.city === "string") input.city = b.city.trim();
  if (typeof b.available === "boolean") input.available = b.available;

  const updated = await updateDoctor(params.id, input);
  if (!updated) {
    return NextResponse.json({ error: "Médecin introuvable." }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } },
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const ok = await deleteDoctor(params.id);
  if (!ok) {
    return NextResponse.json({ error: "Médecin introuvable." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
