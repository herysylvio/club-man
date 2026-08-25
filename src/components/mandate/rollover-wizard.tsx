"use client";

import { useState } from "react";
import {
  RefreshCw,
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Building,
  Award,
  Users,
  Sparkles,
  PartyPopper,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

interface RolloverWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
  currentMandateLabel?: string;
  oeuvreBalance?: number;
  adminBalance?: number;
  members?: any[];
}

export function RolloverWizard({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
  currentMandateLabel = "2025-2026",
  oeuvreBalance = 9850,
  adminBalance = 3950,
  members = [],
}: RolloverWizardProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [newLabel, setNewLabel] = useState("2026-2027");
  const [startDate, setStartDate] = useState("2026-07-01");
  const [endDate, setEndDate] = useState("2027-06-30");
  const [motto, setMotto] = useState("Agir avec le cœur pour illuminer l'avenir");

  // Selected new officers
  const [selectedPresident, setSelectedPresident] = useState(
    members[1]?.id || members[0]?.id || ""
  );
  const [selectedSecretary, setSelectedSecretary] = useState(
    members[2]?.id || members[0]?.id || ""
  );
  const [selectedTreasurer, setSelectedTreasurer] = useState(
    members[3]?.id || members[0]?.id || ""
  );

  if (!isOpen) return null;

  const handleExecuteRollover = async () => {
    setLoading(true);
    setError(null);

    try {
      const board = [
        {
          membershipId: selectedPresident || members[0]?.id,
          roleType: "PRESIDENT",
          customTitle: "Président de Club (Élu)",
        },
        {
          membershipId: selectedSecretary || members[1]?.id,
          roleType: "SECRETARY",
          customTitle: "Secrétaire Général",
        },
        {
          membershipId: selectedTreasurer || members[2]?.id,
          roleType: "TREASURER",
          customTitle: "Trésorier",
        },
      ];

      const res = await fetch("/api/mandate/rollover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clubSlug,
          newLabel,
          startDate,
          endDate,
          motto,
          newBoard: board,
        }),
      });

      if (!res.ok) throw new Error("Erreur lors de la passation de mandat.");

      setStep(4); // Success Celebration Step
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Assistant de Passation Annuelle de Mandat
              </h2>
              <p className="text-xs text-slate-500">
                Transition du mandat {currentMandateLabel} vers le mandat {newLabel}
              </p>
            </div>
          </div>
          {step !== 4 && (
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Stepper Progress */}
        {step < 4 && (
          <div className="grid grid-cols-3 gap-2 my-3 border-b border-slate-100 pb-3 shrink-0 text-xs">
            <div className={`font-semibold flex items-center gap-1.5 ${step >= 1 ? "text-amber-600" : "text-slate-400"}`}>
              <span className="h-5 w-5 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-[11px] font-bold">1</span>
              <span>Bilan de Clôture</span>
            </div>
            <div className={`font-semibold flex items-center gap-1.5 ${step >= 2 ? "text-amber-600" : "text-slate-400"}`}>
              <span className="h-5 w-5 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-[11px] font-bold">2</span>
              <span>Nouveau Mandat</span>
            </div>
            <div className={`font-semibold flex items-center gap-1.5 ${step >= 3 ? "text-amber-600" : "text-slate-400"}`}>
              <span className="h-5 w-5 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-[11px] font-bold">3</span>
              <span>Nouveau Bureau</span>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {/* STEP 1: Bilan de Clôture */}
        {step === 1 && (
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Synthèse des Comptes à la Clôture du Mandat {currentMandateLabel}
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-white border border-emerald-200">
                  <div className="text-[11px] font-semibold text-emerald-800 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Caisse Œuvre (Caritative)
                  </div>
                  <div className="text-xl font-bold text-slate-900 mt-1">
                    {formatCurrency(oeuvreBalance)}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Reporté automatiquement en solde d'ouverture
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-blue-200">
                  <div className="text-[11px] font-semibold text-blue-800 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                    Caisse Admin (Fonctionnement)
                  </div>
                  <div className="text-xl font-bold text-slate-900 mt-1">
                    {formatCurrency(adminBalance)}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Reporté automatiquement en solde d'ouverture
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Tous les procès-verbaux (PV) sont archivés et protégés en lecture seule.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>L'annuaire des membres actifs est intégralement reconduit sur le nouveau cycle.</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
                Annuler
              </Button>
              <Button type="button" variant="gold" size="sm" onClick={() => setStep(2)} className="text-xs gap-1.5 font-bold">
                Continuer
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Configuration Nouveau Mandat */}
        {step === 2 && (
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Libellé du Nouveau Mandat *</label>
                <input
                  type="text"
                  required
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Devise du Nouveau Président</label>
                <input
                  type="text"
                  value={motto}
                  onChange={(e) => setMotto(e.target.value)}
                  className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Date d'ouverture officielle</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Date de clôture officielle</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={() => setStep(1)} className="text-xs">
                <ArrowLeft className="h-3.5 w-3.5 mr-1" />
                Retour
              </Button>
              <Button type="button" variant="gold" size="sm" onClick={() => setStep(3)} className="text-xs gap-1.5 font-bold">
                Continuer vers l'élection du Bureau
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Élection du Nouveau Bureau */}
        {step === 3 && (
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Affectation des Rôles du Nouveau Bureau ({newLabel})
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-blue-900">Président Élu du Club</span>
                  <div className="text-[11px] text-slate-500">Direction générale et représentation du club</div>
                </div>
                <select
                  value={selectedPresident}
                  onChange={(e) => setSelectedPresident(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-900 font-semibold focus:border-blue-900 focus:outline-none"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.user.fullName} ({m.occupation || "Membre"})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-blue-900">Secrétaire Général</span>
                  <div className="text-[11px] text-slate-500">Convocations, PV et gestion administrative</div>
                </div>
                <select
                  value={selectedSecretary}
                  onChange={(e) => setSelectedSecretary(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-900 font-semibold focus:border-blue-900 focus:outline-none"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.user.fullName} ({m.occupation || "Membre"})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-blue-900">Trésorier Principal</span>
                  <div className="text-[11px] text-slate-500">Gestion Bi-Caisse, cotisations et bilans</div>
                </div>
                <select
                  value={selectedTreasurer}
                  onChange={(e) => setSelectedTreasurer(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-900 font-semibold focus:border-blue-900 focus:outline-none"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.user.fullName} ({m.occupation || "Membre"})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={() => setStep(2)} className="text-xs">
                <ArrowLeft className="h-3.5 w-3.5 mr-1" />
                Retour
              </Button>
              <Button
                type="button"
                variant="gold"
                size="sm"
                disabled={loading}
                onClick={handleExecuteRollover}
                className="text-xs gap-1.5 font-bold"
              >
                {loading ? "Passation en cours..." : "Effectuer la Passation Officielle"}
                <CheckCircle2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 4: Success Celebration */}
        {step === 4 && (
          <div className="text-center space-y-4 py-6">
            <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <PartyPopper className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Passation de Mandat Réussie avec Succès !
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Le mandat <strong>{currentMandateLabel}</strong> a été archivé en toute sécurité. Le nouveau mandat <strong>{newLabel}</strong> est désormais actif avec ses soldes d'ouverture reportés et son nouveau bureau.
            </p>
            <div className="pt-4">
              <Button variant="primary" size="sm" onClick={onClose} className="text-xs">
                Accéder au Nouveau Mandat ({newLabel})
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
