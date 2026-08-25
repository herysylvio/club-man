"use client";

import { useState } from "react";
import { Printer, Download, X, Award, ShieldCheck, Building, CheckCircle2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";

interface AnnualReportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  clubName?: string;
  clubType?: "LIONS" | "ROTARY" | "KIWANIS" | "CUSTOM";
  mandateLabel?: string;
  oeuvreBalance?: number;
  adminBalance?: number;
}

export function AnnualReportDialog({
  isOpen,
  onClose,
  clubName = "Lions Club Paris Doyen",
  clubType = "LIONS",
  mandateLabel = "2025-2026",
  oeuvreBalance = 9850000,
  adminBalance = 3950000,
}: AnnualReportDialogProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[90vh]">
        {/* Top Actions Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0 print:hidden">
          <div className="flex items-center gap-2">
            <Badge variant="lions" className="text-xs">
              Rapport Officiel de Fin de Mandat
            </Badge>
            <span className="text-xs text-slate-500 font-medium">
              Destiné à l'Assemblée Générale & au Gouverneur de District
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handlePrint}
              className="text-xs h-8 gap-1.5 font-semibold text-slate-700"
            >
              <Printer className="h-3.5 w-3.5" />
              Imprimer / Export PDF
            </Button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Official Document */}
        <div className="flex-1 overflow-y-auto pr-2 mt-4 space-y-6 text-xs text-slate-800 leading-relaxed font-sans print:overflow-visible">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🦁</span>
                <h1 className="text-xl font-black uppercase tracking-tight text-slate-900">
                  {clubName}
                </h1>
              </div>
              <p className="text-xs font-semibold text-blue-900 mt-0.5">
                District 417 / 103 • Charte constitutive de 1953
              </p>
              <p className="text-[11px] text-slate-500 italic mt-1">
                &ldquo;Nous Servons — Transmettre l'espoir par l'action collective&rdquo;
              </p>
            </div>

            <div className="text-right">
              <div className="font-extrabold text-sm text-slate-900">
                BILAN ANNUEL CONSOLIDÉ
              </div>
              <div className="text-xs font-bold text-amber-700 mt-0.5">
                MANDAT {mandateLabel}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                Établi le {formatDate(new Date())}
              </div>
            </div>
          </div>

          {/* Section 1 : Rapport Moral & Statutaire */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 bg-slate-100 p-1.5 rounded">
              I. Rapport Moral & Vie Statutaire du Club
            </h2>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="border border-slate-200 p-2 rounded-lg bg-slate-50">
                <div className="text-base font-bold text-slate-900">15 Membres</div>
                <div className="text-[10px] text-slate-500">Effectif total actif (+2 intronisés)</div>
              </div>
              <div className="border border-slate-200 p-2 rounded-lg bg-slate-50">
                <div className="text-base font-bold text-slate-900">18 Réunions</div>
                <div className="text-[10px] text-slate-500">14 statutaires + 4 conseils</div>
              </div>
              <div className="border border-slate-200 p-2 rounded-lg bg-slate-50">
                <div className="text-base font-bold text-emerald-700">92% Assiduité</div>
                <div className="text-[10px] text-slate-500">Quorum atteint à 100%</div>
              </div>
            </div>
            <p className="text-slate-600 text-[11px] pt-1">
              Le club a maintenu une forte régularité dans ses réunions statutaires, favorisant la convivialité et la transmission des valeurs de service. L'ensemble des procès-verbaux de séance a été consigné et approuvé.
            </p>
          </div>

          {/* Section 2 : Rapport d'Impact Social (Caisse Œuvre) */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 bg-emerald-50 text-emerald-900 p-1.5 rounded flex items-center justify-between">
              <span>II. Rapport d'Impact Social & Actions Caritatives (Caisse Œuvre)</span>
              <span className="text-[10px] font-bold">100% Dons & Mécénats</span>
            </h2>

            <table className="w-full text-left text-[11px] border border-slate-200 rounded">
              <thead className="bg-slate-50 border-b border-slate-200 font-semibold">
                <tr>
                  <th className="p-2">Action / Projet Caritatif</th>
                  <th className="p-2">Bénéficiaires Cibles</th>
                  <th className="p-2 text-right">Fonds Alloués</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-2 font-medium">Opération Santé Visuelle & Dépistage</td>
                  <td className="p-2">250 enfants scolarisés</td>
                  <td className="p-2 text-right font-bold text-emerald-800">4 200 000 Ar</td>
                </tr>
                <tr>
                  <td className="p-2 font-medium">Financement Soins & Lunettes</td>
                  <td className="p-2">Familles défavorisées</td>
                  <td className="p-2 text-right font-bold text-emerald-800">2 350 000 Ar</td>
                </tr>
                <tr>
                  <td className="p-2 font-medium">Don Mécénat Partenaire</td>
                  <td className="p-2">Action cécité précoce</td>
                  <td className="p-2 text-right font-bold text-emerald-800">1 500 000 Ar</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 3 : Rapport Financier Certifié Bi-Caisse */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 bg-blue-50 text-blue-900 p-1.5 rounded flex items-center justify-between">
              <span>III. Rapport Financier Certifié & Comptes de Clôture (Bi-Caisse)</span>
              <span className="text-[10px] font-bold">Séparation Stricte Respectée</span>
            </h2>

            <table className="w-full text-left text-[11px] border border-slate-200">
              <thead className="bg-slate-50 border-b border-slate-200 font-semibold">
                <tr>
                  <th className="p-2">Éléments Comptables</th>
                  <th className="p-2 text-right">Caisse Œuvre (Caritatif)</th>
                  <th className="p-2 text-right">Caisse Admin (Club)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-2 text-slate-600">Solde d'Ouverture au 01/07/2025</td>
                  <td className="p-2 text-right font-mono">6 500 000 Ar</td>
                  <td className="p-2 text-right font-mono">2 400 000 Ar</td>
                </tr>
                <tr>
                  <td className="p-2 text-slate-600">Total Recettes / Entrées de l'exercice</td>
                  <td className="p-2 text-right font-mono text-emerald-700 font-bold">+5 700 000 Ar</td>
                  <td className="p-2 text-right font-mono text-blue-700 font-bold">+2 880 000 Ar</td>
                </tr>
                <tr>
                  <td className="p-2 text-slate-600">Total Dépenses / Sorties de l'exercice</td>
                  <td className="p-2 text-right font-mono text-amber-700">-2 350 000 Ar</td>
                  <td className="p-2 text-right font-mono text-slate-800">-1 330 000 Ar</td>
                </tr>
                <tr className="bg-slate-50/80 font-bold border-t border-slate-300">
                  <td className="p-2 text-slate-900">Solde Final de Clôture au 30/06/2026</td>
                  <td className="p-2 text-right font-mono text-emerald-800">{formatCurrency(oeuvreBalance)}</td>
                  <td className="p-2 text-right font-mono text-blue-800">{formatCurrency(adminBalance)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Signatures */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4 text-center">
            <div className="space-y-8">
              <div className="font-bold text-slate-900">Le Président de Club</div>
              <div className="text-[10px] text-slate-400 italic">Jean-Pierre Delamare</div>
            </div>
            <div className="space-y-8">
              <div className="font-bold text-slate-900">La Secrétaire Générale</div>
              <div className="text-[10px] text-slate-400 italic">Sophie Berthelot</div>
            </div>
            <div className="space-y-8">
              <div className="font-bold text-slate-900">Le Trésorier Principal</div>
              <div className="text-[10px] text-slate-400 italic">Marc de Montmirail</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
