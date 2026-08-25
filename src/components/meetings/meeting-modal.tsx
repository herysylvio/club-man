"use client";

import { useState } from "react";
import { CalendarPlus, X, Check, Utensils, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
}

export function MeetingModal({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
}: MeetingModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    type: "STATUTORY",
    title: "",
    scheduledAt: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 16),
    location: "Salon Pourpre - Hôtel Le Méridien Étoile",
    address: "81 Boulevard Gouvion-Saint-Cyr, 75017 Paris",
    mealCost: "45",
    agenda: `1. Accueil du Protocole
2. Mot d'ouverture du Président
3. Conférence thématique
4. Dîner statutaire et échanges
5. Point sur les actions de la Caisse Œuvre
6. Clôture de la séance`,
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, clubSlug }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de la création.");

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-900">
              <CalendarPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Programmer une Réunion
              </h2>
              <p className="text-xs text-slate-500">
                Statutaire, Conseil d'administration ou Commission
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Type de réunion</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
              >
                <option value="STATUTORY">Réunion Statutaire (avec repas)</option>
                <option value="BOARD">Conseil d'Administration / Bureau</option>
                <option value="COMMISSION">Commission d'Action</option>
                <option value="ASSEMBLY">Assemblée Générale</option>
                <option value="GALA">Soirée de Gala / Passation</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Date et Heure *</label>
              <input
                type="datetime-local"
                required
                value={form.scheduledAt}
                onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Titre de la séance *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ex: Dîner Statutaire & Conférence : 'L'action humanitaire moderne'"
              className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Lieu / Salle</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Ex: Hôtel Le Méridien Étoile"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Prix du Repas (€ / membre)</label>
              <input
                type="number"
                value={form.mealCost}
                onChange={(e) => setForm({ ...form, mealCost: e.target.value })}
                placeholder="45"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Ordre du Jour Prévisionnel</label>
            <textarea
              rows={4}
              value={form.agenda}
              onChange={(e) => setForm({ ...form, agenda: e.target.value })}
              className="w-full rounded-lg border border-slate-200 p-2.5 font-mono text-xs focus:border-blue-900 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
              Annuler
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="text-xs gap-1.5 font-bold">
              {loading ? "Création..." : "Programmer la Réunion"}
              <Check className="h-3.5 w-3.5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
