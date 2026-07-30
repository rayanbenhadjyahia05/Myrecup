// Stockage des médecins dans un fichier JSON local.
//
// ⚠️ Fonctionne en développement (npm run dev). En production sur un hébergeur
// « serverless » (Vercel), le disque est en lecture seule : il faudra remplacer
// ce module par une vraie base de données (ex. Supabase). Tout le reste du code
// passe par ces fonctions, donc seul CE fichier sera à changer.

import { promises as fs } from "fs";
import path from "path";

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  city: string;
  available: boolean;
}

export type DoctorInput = Omit<Doctor, "id">;

const filePath = path.join(process.cwd(), "data", "doctors.json");

export async function getDoctors(): Promise<Doctor[]> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function saveDoctors(doctors: Doctor[]): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(doctors, null, 2), "utf8");
}

export async function addDoctor(input: DoctorInput): Promise<Doctor> {
  const doctors = await getDoctors();
  const doctor: Doctor = {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now()),
    ...input,
  };
  doctors.push(doctor);
  await saveDoctors(doctors);
  return doctor;
}

export async function updateDoctor(
  id: string,
  input: Partial<DoctorInput>,
): Promise<Doctor | null> {
  const doctors = await getDoctors();
  const index = doctors.findIndex((d) => d.id === id);
  if (index === -1) return null;
  doctors[index] = { ...doctors[index], ...input };
  await saveDoctors(doctors);
  return doctors[index];
}

export async function deleteDoctor(id: string): Promise<boolean> {
  const doctors = await getDoctors();
  const next = doctors.filter((d) => d.id !== id);
  if (next.length === doctors.length) return false;
  await saveDoctors(next);
  return true;
}
