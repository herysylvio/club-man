"use client";

import { useState } from "react";
import { FolderPlus, X, UploadCloud, Lock, Users, Globe, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DocumentUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
}

export function DocumentUploadModal({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
}: DocumentUploadModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("STATUTES");
  const [visibility, setVisibility] = useState("MEMBERS_ONLY");
  const [fileUrl, setFileUrl] = useState("https://drive.google.com/sample-file.pdf");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clubSlug,
          title,
          category,
          visibility,
          fileUrl,
          fileType: "application/pdf",
          fileSize: 450000,
        }),
      });

      if (!res.ok) throw new Error("Erreur lors de l'ajout du document.");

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
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-900">
              <FolderPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Ajouter un Document à l'Espace Sécurisé
              </h2>
              <p className="text-xs text-slate-500">
                Classement par catégorie et gestion des accès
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
          <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Titre du document *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Statuts constitutifs Lions Club Paris Doyen"
              className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Dossier / Catégorie</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
            >
              <option value="STATUTES">Statuts & Règlements Intérieurs</option>
              <option value="PV">Procès-Verbaux (PV) & Émargements</option>
              <option value="BUDGET">Budgets Prévisionnels & Bilans Financiers</option>
              <option value="RECEIPT">Justificatifs Comptables & Factures</option>
              <option value="GENERAL">Presse, Partenariats & Général</option>
            </select>
          </div>

          {/* Visibility Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Niveau de Confidentialité & Visibilité</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setVisibility("PUBLIC")}
                className={`p-2.5 rounded-lg border text-center text-xs flex flex-col items-center gap-1 transition ${
                  visibility === "PUBLIC"
                    ? "border-blue-900 bg-blue-50 text-blue-950 font-bold ring-1 ring-blue-900"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Globe className="h-4 w-4 text-emerald-600" />
                <span>🌐 Public</span>
              </button>

              <button
                type="button"
                onClick={() => setVisibility("MEMBERS_ONLY")}
                className={`p-2.5 rounded-lg border text-center text-xs flex flex-col items-center gap-1 transition ${
                  visibility === "MEMBERS_ONLY"
                    ? "border-blue-900 bg-blue-50 text-blue-950 font-bold ring-1 ring-blue-900"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Users className="h-4 w-4 text-blue-600" />
                <span>👥 Membres</span>
              </button>

              <button
                type="button"
                onClick={() => setVisibility("BOARD_ONLY")}
                className={`p-2.5 rounded-lg border text-center text-xs flex flex-col items-center gap-1 transition ${
                  visibility === "BOARD_ONLY"
                    ? "border-blue-900 bg-blue-50 text-blue-950 font-bold ring-1 ring-blue-900"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Lock className="h-4 w-4 text-amber-600" />
                <span>🔒 Bureau</span>
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Lien Google Drive / URL Fichier</label>
            <input
              type="text"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
              Annuler
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={loading} className="text-xs gap-1.5 font-bold">
              {loading ? "Enregistrement..." : "Ajouter à l'Espace Documentaire"}
              <Check className="h-3.5 w-3.5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
