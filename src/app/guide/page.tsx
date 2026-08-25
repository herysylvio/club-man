"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  ShieldCheck,
  Building,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Calendar,
  Wallet,
  RefreshCw,
  HelpCircle,
  FileText,
  Users,
} from "lucide-react";

export default function GuidePage() {
  const [activeTopic, setActiveTopic] = useState<"bi-caisse" | "secretary" | "treasurer" | "rollover">("bi-caisse");

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel="2025-2026">
      <div className="space-y-6 max-w-5xl">
        {/* Top Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-blue-900" />
            Guide Pratique & Règles Statutaires du Club
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manuel de référence pour les officiers de bureau, secrétaires, trésoriers et membres.
          </p>
        </div>

        {/* Topic Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm text-xs">
          <button
            onClick={() => setActiveTopic("bi-caisse")}
            className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 transition ${
              activeTopic === "bi-caisse"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            1. La Règle d'Or Bi-Caisse
          </button>

          <button
            onClick={() => setActiveTopic("secretary")}
            className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 transition ${
              activeTopic === "secretary"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Calendar className="h-4 w-4 text-blue-400" />
            2. Guide du Secrétaire (Quorum & PV IA)
          </button>

          <button
            onClick={() => setActiveTopic("treasurer")}
            className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 transition ${
              activeTopic === "treasurer"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Wallet className="h-4 w-4 text-amber-400" />
            3. Guide du Trésorier & Cotisations
          </button>

          <button
            onClick={() => setActiveTopic("rollover")}
            className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 transition ${
              activeTopic === "rollover"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <RefreshCw className="h-4 w-4 text-purple-400" />
            4. Passation Annuelle de Mandat
          </button>
        </div>

        {/* TOPIC 1: BI-CAISSE */}
        {activeTopic === "bi-caisse" && (
          <div className="space-y-4">
            <Card className="border-l-4 border-l-emerald-500 shadow-sm">
              <CardHeader>
                <Badge variant="oeuvre" className="w-fit">Principe Fondamental</Badge>
                <CardTitle className="text-lg font-bold text-slate-900 mt-2">
                  L'Étanchéité Absolue entre Caisse Œuvre et Caisse Administrative
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Exigence statutaire et fiscale de tous les clubs de service (Lions, Rotary, Kiwanis, etc.)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-slate-700 leading-relaxed">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                    <div className="font-bold text-emerald-900 flex items-center gap-1.5 text-sm">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      🟢 Caisse Œuvre (Caritative)
                    </div>
                    <ul className="space-y-1.5 text-emerald-950 text-[11px]">
                      <li>• <strong>Ressources :</strong> Dons du public, mécénat entreprise, recettes des tombolas, ventes aux enchères, événements caritatifs.</li>
                      <li>• <strong>Emplois :</strong> 100% alloué aux actions sociales et associations bénéficiaires.</li>
                      <li>• <strong>Règle stricte :</strong> Zéro frais de repas ou de fonctionnement interne.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 space-y-2">
                    <div className="font-bold text-blue-900 flex items-center gap-1.5 text-sm">
                      <Building className="h-4 w-4 text-blue-600" />
                      🔵 Caisse Administrative (Club)
                    </div>
                    <ul className="space-y-1.5 text-blue-950 text-[11px]">
                      <li>• <strong>Ressources :</strong> Cotisations annuelles des membres, quotes-parts repas des réunions statutaires.</li>
                      <li>• <strong>Emplois :</strong> Cotisations au District et à l'International, assurance responsabilité civile, fanions, repas traiteur.</li>
                      <li>• <strong>Règle stricte :</strong> Financée exclusivement par les membres.</li>
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Avertissement Juridique :</strong> Tout transfert de fonds de la Caisse Œuvre vers la Caisse Administrative est strictement interdit par les statuts internationaux et peut engager la responsabilité pénale du Président et du Trésorier.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TOPIC 2: SECRETARY */}
        {activeTopic === "secretary" && (
          <div className="space-y-4">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Rôle du Secrétaire : Convocations, Émargement & Studio PV IA
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Garant de la mémoire et de la régularité juridique des délibérations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-slate-700 leading-relaxed">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="h-6 w-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs font-bold shrink-0">1</div>
                    <div>
                      <strong className="text-slate-900">Diffusion des Convocations (Module Communications)</strong>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Envoyez la convocation au moins 8 jours avant la réunion statutaire avec l'ordre du jour prévisionnel et l'estimation traiteur.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="h-6 w-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs font-bold shrink-0">2</div>
                    <div>
                      <strong className="text-slate-900">Feuille d'Émargement & Quorum Statutaire</strong>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Pointez les présents, excusés et invités. Le système calcule automatiquement si le Quorum (50% + 1) est atteint pour valider les votes.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="h-6 w-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs font-bold shrink-0">3</div>
                    <div>
                      <strong className="text-slate-900">Studio PV IA (Génération en 2 minutes)</strong>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Saisissez vos notes brutes dans le Studio PV. L'IA structure le procès-verbal officiel avec constatation du quorum, synthèse des interventions et résolutions votées, prêt à être signé et imprimé.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TOPIC 3: TREASURER */}
        {activeTopic === "treasurer" && (
          <div className="space-y-4">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Rôle du Trésorier : Règlements, Cotisations & Grand Livre
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Tenue de la comptabilité analytique en Ariary MGA
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-slate-700 leading-relaxed">
                <div className="space-y-3">
                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5">
                    <div className="font-bold text-slate-900">Recouvrement des Cotisations Annuelles</div>
                    <p className="text-slate-600 text-[11px]">
                      Le tarif annuel moyen est fixé à <strong>360 000 Ar</strong> par membre (soit deux acomptes de 180 000 Ar). Utilisez le bouton de relance automatique pour notifier les membres en retard en un clic.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5">
                    <div className="font-bold text-slate-900">Saisie des Écritures & Export Comptable</div>
                    <p className="text-slate-600 text-[11px]">
                      Chaque dépense ou recette doit être affectée rigoureusement à sa Caisse. En fin de mandat, téléchargez le Grand Livre en CSV pour le vérificateur aux comptes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TOPIC 4: ROLLOVER */}
        {activeTopic === "rollover" && (
          <div className="space-y-4">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Passation Annuelle de Mandat (Rollover en 1 Clic)
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Transition fluide d'un exercice à l'autre au 1er Juillet
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs text-slate-700 leading-relaxed">
                <div className="space-y-2">
                  <p className="text-slate-600">
                    Les clubs de service fonctionnent selon un cycle annuel strict (du 1er juillet au 30 juin). L'assistant de passation garantit qu'aucune donnée historique n'est perdue :
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                      <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Report Automatique des Soldes
                      </div>
                      <p className="text-slate-500 text-[11px]">
                        Les soldes de clôture de la Caisse Œuvre et de la Caisse Admin deviennent les soldes d'ouverture de l'exercice suivant.
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                      <div className="font-bold text-blue-900 flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-blue-600" />
                        Archivage Inaltérable
                      </div>
                      <p className="text-slate-500 text-[11px]">
                        Tous les procès-verbaux, présences et comptes du mandat sortant sont verrouillés en lecture seule pour consultation future.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
