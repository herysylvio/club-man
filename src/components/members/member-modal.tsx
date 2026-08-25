"use client";

import { useState } from "react";
import { UserPlus, X, Check, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
}

export function MemberModal({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
}: MemberModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    occupation: "",
    badgeNumber: "",
    sponsorName: "",
    roleType: "MEMBER",
    customTitle: "",
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, clubSlug }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de l'intronisation.");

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
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Introniser un Nouveau Membre
              </h2>
              <p className="text-xs text-slate-500">
                Ajout à l'annuaire et affectation au mandat en cours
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
              <label className="text-xs font-semibold text-slate-700">
                Nom & Prénom *
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Ex: Dr. Martin Dupont"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Adresse Email *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="martin.dupont@email.com"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Téléphone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+33 6 12 34 56 78"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Profession / Activité
              </label>
              <input
                type="text"
                value={form.occupation}
                onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                placeholder="Ex: Architecte, Notaire..."
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Matricule Club / ID
              </label>
              <input
                type="text"
                value={form.badgeNumber}
                onChange={(e) => setForm({ ...form, badgeNumber: e.target.value })}
                placeholder="Ex: LC-75008"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Parrain d'intronisation
              </label>
              <input
                type="text"
                value={form.sponsorName}
                onChange={(e) => setForm({ ...form, sponsorName: e.target.value })}
                placeholder="Nom du parrain"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Role selection */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-2">
            <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-blue-900" />
              Fonction sur le Mandat en Cours
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.roleType}
                onChange={(e) => setForm({ ...form, roleType: e.target.value })}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-800 focus:border-blue-900 focus:outline-none"
              >
                <option value="MEMBER">Membre Actif</option>
                <option value="PRESIDENT">Président de Club</option>
                <option value="VICE_PRESIDENT">Vice-Président</option>
                <option value="SECRETARY">Secrétaire</option>
                <option value="TREASURER">Trésorier</option>
                <option value="PROTOCOL">Chef du Protocole</option>
                <option value="COMMISSION_LEAD">Président de Commission</option>
                <option value="PAST_PRESIDENT">Past-Président</option>
              </select>

              <input
                type="text"
                value={form.customTitle}
                onChange={(e) => setForm({ ...form, customTitle: e.target.value })}
                placeholder="Titre personnalisé (optionnel)"
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
              Annuler
            </Button>
            <Button type="submit" variant="gold" size="sm" disabled={loading} className="text-xs gap-1.5 font-bold">
              {loading ? "Intronisation..." : "Valider l'Intronisation"}
              <Check className="h-3.5 w-3.5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
