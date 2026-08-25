"use client";

import { useState } from "react";
import { HeartHandshake, X, Check, Target, Calendar, Users, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
}

export function CampaignModal({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
}: CampaignModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [targetAmount, setTargetAmount] = useState("6000000");
  const [raisedAmount, setRaisedAmount] = useState("0");
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState("2026-06-30");
  const [partnerNames, setPartnerNames] = useState("Partenaires Locaux, Mairie, Bénévoles");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clubSlug,
          title,
          description,
          targetAmount,
          raisedAmount,
          startDate,
          endDate,
          partnerNames,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de la création de l'action.");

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
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Lancer une Action Caritative
              </h2>
              <p className="text-xs text-slate-500">
                Financement 100% Caisse Œuvres Sociales & Levée de fonds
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
          <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 shrink-0">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 flex-1 overflow-y-auto pr-1">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Titre de l'action sociale *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Rentrée Scolaire Solidaire : Kits pour 150 enfants"
              className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Description & Bénéficiaires</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Achat de fournitures scolaires, cartables et manuels pour les élèves des écoles primaires défavorisées."
              className="w-full rounded-lg border border-slate-200 p-2.5 text-xs focus:border-emerald-600 focus:outline-none"
            />
          </div>

          {/* Target Amount & Already Raised */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Objectif Financier (Ar) *</label>
              <input
                type="number"
                step="50000"
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="Ex: 6000000"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-bold focus:border-emerald-600 focus:outline-none text-emerald-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Fonds déjà engagés / collectés (Ar)</label>
              <input
                type="number"
                step="50000"
                value={raisedAmount}
                onChange={(e) => setRaisedAmount(e.target.value)}
                placeholder="Ex: 1500000"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-bold focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Date de lancement</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Date d'échéance prévisionnelle</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Partenaires mécènes & Donateurs</label>
            <input
              type="text"
              value={partnerNames}
              onChange={(e) => setPartnerNames(e.target.value)}
              placeholder="Ex: Entreprises mécènes, Cliniques, Mairie"
              className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-100 shrink-0">
            <span className="text-[11px] text-slate-400">
              Rattaché à la Caisse Œuvre (100% caritatif)
            </span>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
                Annuler
              </Button>
              <Button
                type="submit"
                variant="oeuvre"
                size="sm"
                disabled={loading}
                className="text-xs gap-1.5 font-bold"
              >
                {loading ? "Création..." : "Lancer l'Action"}
                <Check className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
