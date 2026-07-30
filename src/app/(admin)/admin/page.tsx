import AdminDoctors from "@/components/admin/AdminDoctors";
import { SPECIALTIES, CITIES } from "@/lib/medical";

export default function AdminPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink">Médecins</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Ajoutez, modifiez et supprimez les médecins disponibles sur Sa7ti.
        </p>
      </div>
      <AdminDoctors specialties={SPECIALTIES} cities={CITIES} />
    </>
  );
}
