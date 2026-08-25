"use client";

import { useState } from "react";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Building,
  Check,
  X,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  clubSlug?: string;
  defaultAccountType?: "OEUVRE" | "ADMINISTRATIVE";
}

export function TransactionModal({
  isOpen,
  onClose,
  onSuccess,
  clubSlug = "lions-paris-doyen",
  defaultAccountType = "OEUVRE",
}: TransactionModalProps) {
  const [accountType, setAccountType] = useState<"OEUVRE" | "ADMINISTRATIVE">(
    defaultAccountType
  );
  const [type, setType] = useState<"INCOME" | "EXPENSE">("INCOME");
  const [category, setCategory] = useState("Collecte & Action Caritative");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const oeuvreCategories = [
    "Collecte & Action Caritative",
    "Don Entreprise / Mécénat",
    "Don Particulier",
    "Subvention Fondation / Mairie",
    "Versement Association Bénéficiaire",
    "Achat Matériel Action Sociale",
  ];

  const adminCategories = [
    "Cotisations Annuelles",
    "Repas & Réunions Statutaires",
    "Cotisations Internationales & District",
    "Assurance Responsabilité Civile",
    "Frais Bancaires",
    "Fournitures & Fanions Club",
  ];

  const categories = accountType === "OEUVRE" ? oeuvreCategories : adminCategories;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/treasury/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clubSlug,
          accountType,
          type,
          category,
          amount,
          date,
          description,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de l'enregistrement.");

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
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div
              className={`p-2 rounded-xl border ${
                accountType === "OEUVRE"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-blue-50 text-blue-700 border-blue-200"
              }`}
            >
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Saisir une Écriture Comptable
              </h2>
              <p className="text-xs text-slate-500">
                Affectation stricte à la Caisse Œuvre ou Administrative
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
          {/* Caisse Selector Toggle */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">
              1. Sélection de la Caisse (Obligatoire)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setAccountType("OEUVRE");
                  setCategory(oeuvreCategories[0]);
                }}
                className={`flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition ${
                  accountType === "OEUVRE"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/30"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Caisse Œuvre</span>
                </div>
                <Badge variant="oeuvre" className="text-[9px]">Caritatif</Badge>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccountType("ADMINISTRATIVE");
                  setCategory(adminCategories[0]);
                }}
                className={`flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition ${
                  accountType === "ADMINISTRATIVE"
                    ? "border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-600/30"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-blue-600" />
                  <span>Caisse Admin</span>
                </div>
                <Badge variant="admin" className="text-[9px]">Club</Badge>
              </button>
            </div>
          </div>

          {/* Type Recette vs Dépense */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setType("INCOME")}
              className={`p-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                type === "INCOME"
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <ArrowUpRight className="h-4 w-4" />
              Recette / Entrée (+)
            </button>

            <button
              type="button"
              onClick={() => setType("EXPENSE")}
              className={`p-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                type === "EXPENSE"
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <ArrowDownRight className="h-4 w-4" />
              Dépense / Sortie (-)
            </button>
          </div>

          {/* Category & Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Catégorie comptable</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-800 focus:border-blue-900 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Montant (Ar) *</label>
              <input
                type="number"
                step="1000"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Ex: 500000"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-bold focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Date & Description */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Date d'opération</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Libellé / Description *</label>
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: Don mécénat BNP pour chiens guides"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
              Annuler
            </Button>
            <Button
              type="submit"
              variant={accountType === "OEUVRE" ? "oeuvre" : "admin"}
              size="sm"
              disabled={loading}
              className="text-xs gap-1.5 font-bold"
            >
              {loading ? "Enregistrement..." : "Valider l'Écriture"}
              <Check className="h-3.5 w-3.5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
