"use client";

import { useState } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MemberImportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
}

export function MemberImportDialog({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
}: MemberImportDialogProps) {
  const [csvText, setCsvText] = useState(
    `Nom Complet,Email,Telephone,Profession,Matricule,Role
Guillaume de Nogaret,guillaume.nogaret@avocat-paris.fr,+33 6 88 99 00 11,Avocat au Barreau,LC-75006,MEMBER
Dr. Hélène Curie,helene.curie@recherche.fr,+33 6 77 88 99 00,Chercheuse CNRS,LC-75007,COMMISSION_LEAD
François Villon,f.villon@poetes.org,+33 6 66 77 88 99,Éditeur Littéraire,LC-75008,MEMBER`
  );
  const [parsedMembers, setParsedMembers] = useState<any[]>([]);
  const [step, setStep] = useState<"input" | "preview">("input");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleParse = () => {
    setError(null);
    try {
      const lines = csvText.trim().split("\n");
      if (lines.length < 2) {
        throw new Error("Le fichier CSV doit contenir au moins un en-tête et une ligne de données.");
      }

      const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
      const results = [];

      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(",").map((c) => c.trim());
        if (cols.length >= 2) {
          results.push({
            fullName: cols[0],
            email: cols[1],
            phone: cols[2] || "",
            occupation: cols[3] || "",
            badgeNumber: cols[4] || "",
            roleType: cols[5] || "MEMBER",
          });
        }
      }

      if (results.length === 0) {
        throw new Error("Aucun membre n'a pu être extrait. Vérifiez le format CSV.");
      }

      setParsedMembers(results);
      setStep("preview");
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleConfirmImport = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/members/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clubSlug,
          members: parsedMembers,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de l'importation.");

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
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-900">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Importation en Masse de Membres (CSV / Sheets)
              </h2>
              <p className="text-xs text-slate-500">
                Importez rapidement l'annuaire depuis Excel ou Google Sheets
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
          <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === "input" ? (
          <div className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Collez vos données au format CSV (ou copiez-collez depuis Google Sheets) :
              </label>
              <textarea
                rows={6}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-3 font-mono text-xs text-slate-800 focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="rounded-lg bg-slate-50 border border-slate-100 p-3 text-[11px] text-slate-500">
              <strong>Format attendu :</strong> <code>Nom Complet, Email, Telephone, Profession, Matricule, Role</code>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
                Annuler
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={handleParse} className="text-xs gap-1.5 font-bold">
                Prévisualiser les Membres
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Aperçu : {parsedMembers.length} membre(s) prêts à être intégrés
              </span>
              <Button size="sm" variant="ghost" onClick={() => setStep("input")} className="text-xs h-7">
                ← Modifier le texte
              </Button>
            </div>

            <div className="max-h-60 overflow-y-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                  <tr>
                    <th className="p-2.5">Nom</th>
                    <th className="p-2.5">Email</th>
                    <th className="p-2.5">Profession</th>
                    <th className="p-2.5">Matricule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {parsedMembers.map((m, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{m.fullName}</td>
                      <td className="p-2.5 text-slate-600">{m.email}</td>
                      <td className="p-2.5 text-slate-500">{m.occupation || "-"}</td>
                      <td className="p-2.5 font-mono text-slate-400">{m.badgeNumber || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button type="button" variant="outline" size="sm" onClick={() => setStep("input")} className="text-xs">
                Retour
              </Button>
              <Button
                type="button"
                variant="gold"
                size="sm"
                disabled={loading}
                onClick={handleConfirmImport}
                className="text-xs gap-1.5 font-bold"
              >
                {loading ? "Importation en cours..." : `Confirmer l'import (${parsedMembers.length})`}
                <CheckCircle2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
