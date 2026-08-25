"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  Calendar,
  Users,
  Wallet,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Building,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CLUB_TEMPLATES, ClubType } from "@/types";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    type: "LIONS" as ClubType,
    name: "Lions Club Versailles Grand Siècle",
    district: "District 103 Île-de-France Ouest",
    city: "Versailles",
    mandateLabel: "2025-2026",
    startDate: "2025-07-01",
    endDate: "2026-06-30",
    presidentName: "Alexandre Dumas",
    presidentEmail: "alexandre.dumas@lions-versailles.fr",
    secretaryName: "Catherine de Médicis",
    secretaryEmail: "catherine@lions-versailles.fr",
    treasurerName: "Jean-Baptiste Colbert",
    treasurerEmail: "colbert@lions-versailles.fr",
    initialOeuvreBalance: "5000000",
    initialAdminBalance: "2500000",
  });

  const selectedTemplate = CLUB_TEMPLATES[formData.type];

  const handleCreate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de la création du club.");
      }

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-amber-400 selection:text-slate-900 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white mb-2">
            <ArrowLeft className="h-3.5 w-3.5" /> Retour à l'accueil
          </Link>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Assistant de Configuration Club de Service</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Création de votre Club & Mandat Inaugural
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Configurez votre organisation en quelques clics avec les règles et statuts propres à votre organisation.
          </p>
        </div>

        {/* Stepper Progress */}
        <div className="grid grid-cols-3 gap-2 border-b border-slate-800 pb-4">
          <div
            className={`flex items-center gap-2 text-xs font-semibold ${
              step >= 1 ? "text-amber-400" : "text-slate-500"
            }`}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
              step >= 1 ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-400"
            }`}>
              1
            </span>
            <span>Organisation</span>
          </div>

          <div
            className={`flex items-center gap-2 text-xs font-semibold ${
              step >= 2 ? "text-amber-400" : "text-slate-500"
            }`}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
              step >= 2 ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-400"
            }`}>
              2
            </span>
            <span>Club & Mandat</span>
          </div>

          <div
            className={`flex items-center gap-2 text-xs font-semibold ${
              step >= 3 ? "text-amber-400" : "text-slate-500"
            }`}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
              step >= 3 ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-400"
            }`}>
              3
            </span>
            <span>Bureau & Caisses</span>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-xs">
            {error}
          </div>
        )}

        {/* STEP 1: Choisir le Template */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white">Étape 1 : Sélectionnez votre type d'organisation</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(["LIONS", "ROTARY", "KIWANIS", "CUSTOM"] as ClubType[]).map((type) => {
                const tmpl = CLUB_TEMPLATES[type];
                const isSelected = formData.type === type;
                return (
                  <div
                    key={type}
                    onClick={() => setFormData({ ...formData, type })}
                    className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                      isSelected
                        ? "border-amber-400 bg-slate-800 shadow-lg ring-2 ring-amber-400/40"
                        : "border-slate-800 bg-slate-950 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">
                          {type === "LIONS" && "🦁"}
                          {type === "ROTARY" && "⚙️"}
                          {type === "KIWANIS" && "🌐"}
                          {type === "CUSTOM" && "🤝"}
                        </span>
                        <div>
                          <div className="font-bold text-white text-base">{tmpl.name}</div>
                          <div className="text-xs text-amber-400 italic mt-0.5">
                            &ldquo;{tmpl.defaultMotto}&rdquo;
                          </div>
                        </div>
                      </div>
                      {isSelected && (
                        <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0" />
                      )}
                    </div>

                    <div className="mt-4 text-xs text-slate-400 border-t border-slate-800/80 pt-3">
                      <div><strong className="text-slate-300">Caisse Œuvre :</strong> {tmpl.defaultCaisseOeuvreName}</div>
                      <div className="mt-1"><strong className="text-slate-300">Rôle Président :</strong> {tmpl.roleLabels.PRESIDENT}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-4">
              <Button variant="gold" onClick={() => setStep(2)} className="gap-2">
                Continuer
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Club & Mandat */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white">Étape 2 : Identité du Club & Mandat Inaugural</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Nom Officiel du Club *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  placeholder="Ex: Lions Club Versailles Grand Siècle"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Ville de rattachement</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  placeholder="Ex: Versailles"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">District / Région</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  placeholder="Ex: District 103 Île-de-France Ouest"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Libellé du 1er Mandat *</label>
                <input
                  type="text"
                  value={formData.mandateLabel}
                  onChange={(e) => setFormData({ ...formData, mandateLabel: e.target.value })}
                  className="w-full h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  placeholder="Ex: 2025-2026"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)} className="bg-slate-800 text-slate-300">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Button>
              <Button variant="gold" onClick={() => setStep(3)} className="gap-2">
                Continuer
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Bureau Inaugural & Caisses */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white">Étape 3 : Bureau Inaugural & Soldes des Caisses</h2>

            {/* Bureau */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Users className="h-4 w-4" /> Membres du Bureau
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-300">{selectedTemplate.roleLabels.PRESIDENT} (Nom) *</label>
                  <input
                    type="text"
                    value={formData.presidentName}
                    onChange={(e) => setFormData({ ...formData, presidentName: e.target.value })}
                    className="w-full h-9 rounded-lg border border-slate-700 bg-slate-900 px-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-300">{selectedTemplate.roleLabels.PRESIDENT} (Email) *</label>
                  <input
                    type="email"
                    value={formData.presidentEmail}
                    onChange={(e) => setFormData({ ...formData, presidentEmail: e.target.value })}
                    className="w-full h-9 rounded-lg border border-slate-700 bg-slate-900 px-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-300">{selectedTemplate.roleLabels.TREASURER} (Nom)</label>
                  <input
                    type="text"
                    value={formData.treasurerName}
                    onChange={(e) => setFormData({ ...formData, treasurerName: e.target.value })}
                    className="w-full h-9 rounded-lg border border-slate-700 bg-slate-900 px-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-300">{selectedTemplate.roleLabels.TREASURER} (Email)</label>
                  <input
                    type="email"
                    value={formData.treasurerEmail}
                    onChange={(e) => setFormData({ ...formData, treasurerEmail: e.target.value })}
                    className="w-full h-9 rounded-lg border border-slate-700 bg-slate-900 px-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Soldes initiaux Bi-Caisse */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                <Wallet className="h-4 w-4" /> Soldes d'Ouverture des Caisses
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/20 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-400">Caisse Œuvre (Dons & Actions)</span>
                    <Badge variant="oeuvre" className="text-[10px]">100% Caritatif</Badge>
                  </div>
                  <input
                    type="number"
                    value={formData.initialOeuvreBalance}
                    onChange={(e) => setFormData({ ...formData, initialOeuvreBalance: e.target.value })}
                    className="w-full h-9 rounded-lg border border-emerald-700 bg-slate-900 px-3 text-xs text-white focus:border-emerald-400 focus:outline-none font-bold"
                    placeholder="5000000"
                  />
                </div>

                <div className="p-3 rounded-lg border border-blue-500/30 bg-blue-950/20 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-400">Caisse Administrative (Fonctionnement)</span>
                    <Badge variant="admin" className="text-[10px]">Cotisations</Badge>
                  </div>
                  <input
                    type="number"
                    value={formData.initialAdminBalance}
                    onChange={(e) => setFormData({ ...formData, initialAdminBalance: e.target.value })}
                    className="w-full h-9 rounded-lg border border-blue-700 bg-slate-900 px-3 text-xs text-white focus:border-blue-400 focus:outline-none font-bold"
                    placeholder="2500000"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)} className="bg-slate-800 text-slate-300">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Button>
              <Button variant="gold" onClick={handleCreate} disabled={loading} className="gap-2">
                {loading ? "Création en cours..." : "Créer le Club & Ouvrir l'Espace"}
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
