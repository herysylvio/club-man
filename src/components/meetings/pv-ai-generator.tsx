"use client";

import { useState } from "react";
import {
  Sparkles,
  FileText,
  CheckCircle2,
  Download,
  Printer,
  Copy,
  Check,
  X,
  Edit3,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PvAiGeneratorProps {
  meeting: any;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PvAiGenerator({
  meeting,
  isOpen,
  onClose,
  onSuccess,
}: PvAiGeneratorProps) {
  const [activeTab, setActiveTab] = useState<"input" | "preview">("input");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [presidentName, setPresidentName] = useState("Jean-Pierre Delamare");
  const [secretaryName, setSecretaryName] = useState("Sophie Berthelot");
  const [rawNotes, setRawNotes] = useState(
    `Le Président ouvre la séance statutaire à 20h00. Accueil chaleureux des invités.
Le conférencier invité présente un exposé passionnant sur les nouvelles technologies au service du dépistage visuel précoce chez l'enfant.
Discussion générale et questions des membres.
Le Trésorier présente un point sur l'état des caisses et confirme un solde positif de 9 850 € sur la Caisse Œuvre.
Préparation de l'opération Tulipes et Chiens Guides.`
  );
  const [resolutionsText, setResolutionsText] = useState(
    `Approbation du PV de la réunion précédente
Validation du budget de 2 500 € alloué à l'achat du matériel pour l'opération Chiens Guides
Fixation de la date de la prochaine réunion statutaire au 15 du mois prochain`
  );

  const [generatedMd, setGeneratedMd] = useState<string>(
    meeting?.minutes?.contentMd || ""
  );

  if (!isOpen || !meeting) return null;

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const resolutions = resolutionsText
        .split("\n")
        .map((r) => r.trim())
        .filter((r) => r.length > 0);

      const res = await fetch(`/api/meetings/${meeting.id}/generate-pv`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          presidentName,
          secretaryName,
          rawNotes,
          resolutions,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de la génération du PV.");

      setGeneratedMd(data.minutes.contentMd);
      setActiveTab("preview");
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedMd], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `PV-${meeting.title.replace(/[^a-zA-Z0-9]/g, "-")}.md`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Studio de Rédaction de Procès-Verbal par IA
              </h2>
              <p className="text-xs text-slate-500 truncate max-w-md">
                Génération automatique du PV formel avec Quorum, Délibérations et Résolutions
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

        {/* Tab switcher */}
        <div className="flex items-center justify-between my-3 shrink-0">
          <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
            <button
              onClick={() => setActiveTab("input")}
              className={`px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "input"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              Saisie des Notes de Séance
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "preview"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Aperçu du PV Formel
              {generatedMd && <Badge variant="success" className="text-[9px] h-4">Prêt</Badge>}
            </button>
          </div>

          {activeTab === "preview" && generatedMd && (
            <div className="flex items-center gap-1.5">
              <Button size="sm" variant="outline" onClick={handleCopy} className="text-xs h-7 gap-1">
                {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copié !" : "Copier"}
              </Button>
              <Button size="sm" variant="outline" onClick={handleDownload} className="text-xs h-7 gap-1">
                <Download className="h-3 w-3" />
                Export .MD
              </Button>
              <Button size="sm" variant="outline" onClick={handlePrint} className="text-xs h-7 gap-1">
                <Printer className="h-3 w-3" />
                Imprimer PDF
              </Button>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 shrink-0">
            {error}
          </div>
        )}

        {/* TAB 1: Input Notes */}
        {activeTab === "input" ? (
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Présidence de séance</label>
                <input
                  type="text"
                  value={presidentName}
                  onChange={(e) => setPresidentName(e.target.value)}
                  className="w-full h-8 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Secrétariat de séance</label>
                <input
                  type="text"
                  value={secretaryName}
                  onChange={(e) => setSecretaryName(e.target.value)}
                  className="w-full h-8 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Notes brutes & Débats de la séance (Le secrétaire peut taper au fil de l'eau) :
              </label>
              <textarea
                rows={5}
                value={rawNotes}
                onChange={(e) => setRawNotes(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-blue-900 focus:outline-none font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">
                Décisions et Résolutions votées (une par ligne) :
              </label>
              <textarea
                rows={3}
                value={resolutionsText}
                onChange={(e) => setResolutionsText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-blue-900 focus:outline-none font-sans"
              />
            </div>

            <div className="rounded-lg bg-amber-50/70 border border-amber-200/60 p-3 text-xs text-amber-900 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-600 shrink-0" />
              <span>
                L'IA vérifiera automatiquement la <strong>feuille d'émargement</strong>, calculera le <strong>quorum statutaire</strong> et rédigera le document final prêt à archiver.
              </span>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
                Annuler
              </Button>
              <Button
                type="button"
                variant="gold"
                size="sm"
                disabled={loading}
                onClick={handleGenerate}
                className="text-xs gap-1.5 font-bold"
              >
                {loading ? "Génération IA en cours..." : "Générer le Procès-Verbal avec l'IA"}
                <Sparkles className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ) : (
          /* TAB 2: Generated Preview & Editor */
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {generatedMd ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <textarea
                  rows={15}
                  value={generatedMd}
                  onChange={(e) => setGeneratedMd(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-800 focus:border-blue-900 focus:outline-none leading-relaxed"
                />
              </div>
            ) : (
              <div className="p-12 text-center text-xs text-slate-400">
                Aucun PV généré pour le moment. Cliquez sur l'onglet de saisie pour le générer.
              </div>
            )}

            <div className="flex justify-between items-center pt-2 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={() => setActiveTab("input")} className="text-xs">
                ← Modifier les notes
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={onClose} className="text-xs gap-1.5 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Valider & Fermer le Studio
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
