"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  city: string;
  available: boolean;
}

const emptyForm = { name: "", specialty: "", city: "", available: true };

export default function AdminDoctors({
  specialties,
  cities,
}: {
  specialties: string[];
  cities: string[];
}) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/doctors")
      .then((r) => r.json())
      .then((data) => setDoctors(data))
      .catch(() => setError("Impossible de charger les médecins."))
      .finally(() => setLoading(false));
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.specialty || !form.city) {
      setError("Le nom, la spécialité et la ville sont obligatoires.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const url = editingId ? `/api/doctors/${editingId}` : "/api/doctors";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const saved: Doctor = await res.json();
      setDoctors((prev) =>
        editingId ? prev.map((d) => (d.id === saved.id ? saved : d)) : [...prev, saved],
      );
      resetForm();
    } catch {
      setError("L'enregistrement a échoué. Réessayez.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (doctor: Doctor) => {
    setForm({
      name: doctor.name,
      specialty: doctor.specialty,
      city: doctor.city,
      available: doctor.available,
    });
    setEditingId(doctor.id);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (doctor: Doctor) => {
    if (!confirm(`Supprimer ${doctor.name} ?`)) return;
    try {
      const res = await fetch(`/api/doctors/${doctor.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setDoctors((prev) => prev.filter((d) => d.id !== doctor.id));
      if (editingId === doctor.id) resetForm();
    } catch {
      setError("La suppression a échoué.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <div className="space-y-6">
      {/* Formulaire ajouter / modifier */}
      <section className="glass rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-ink">
          {editingId ? "Modifier le médecin" : "Ajouter un médecin"}
        </h2>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-ink-muted">Nom</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Dr. Prénom Nom"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Spécialité</label>
            <select
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              className={inputClass}
            >
              <option value="">— Choisir —</option>
              {specialties.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Ville</label>
            <select
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className={inputClass}
            >
              <option value="">— Choisir —</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm text-ink-muted sm:col-span-2">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) => setForm({ ...form, available: e.target.checked })}
              className="h-4 w-4 rounded border-line accent-primary"
            />
            Disponible à la réservation
          </label>

          {error && <p className="text-sm text-red-500 sm:col-span-2">{error}</p>}

          <div className="flex gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glass transition-colors hover:bg-primary-600 disabled:opacity-60"
            >
              <Icon name={editingId ? "check" : "plus"} size={18} />
              {saving ? "Enregistrement…" : editingId ? "Enregistrer" : "Ajouter"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl bg-primary-50 px-5 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:text-primary dark:bg-white/5"
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Liste des médecins */}
      <section className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Médecins enregistrés</h2>
          <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary dark:bg-white/10 dark:text-primary-200">
            {doctors.length}
          </span>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-ink-muted">Chargement…</p>
        ) : doctors.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-300">
              <Icon name="stethoscope" size={26} />
            </span>
            <div>
              <p className="font-semibold text-ink">Aucun médecin</p>
              <p className="mt-1 text-sm text-ink-muted">
                Ajoutez votre premier médecin avec le formulaire ci-dessus.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            {doctors.map((d) => (
              <div
                key={d.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-300">
                    <Icon name="stethoscope" size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{d.name}</p>
                    <p className="text-sm text-ink-muted">
                      {d.specialty} · {d.city}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      d.available
                        ? "bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300"
                        : "bg-primary-100 text-primary-700 dark:bg-white/10 dark:text-ink-muted"
                    }`}
                  >
                    {d.available ? "Disponible" : "Indisponible"}
                  </span>
                  <button
                    onClick={() => handleEdit(d)}
                    aria-label="Modifier"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-primary-50 hover:text-primary dark:hover:bg-white/10"
                  >
                    <Icon name="settings" size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(d)}
                    aria-label="Supprimer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <Icon name="trash" size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
