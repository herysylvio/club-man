"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TransactionModal } from "@/components/treasury/transaction-modal";
import { TreasuryCharts } from "@/components/treasury/treasury-charts";
import { DuesManager } from "@/components/treasury/dues-manager";
import {
  Wallet,
  ShieldCheck,
  Building,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Download,
  BarChart3,
  BookOpen,
  Award,
  Filter,
} from "lucide-react";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export default function TreasuryPage() {
  const [activeTab, setActiveTab] = useState<"general" | "analytics" | "dues">("general");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDefaultAccount, setModalDefaultAccount] = useState<"OEUVRE" | "ADMINISTRATIVE">("OEUVRE");
  const [loading, setLoading] = useState(true);

  const [oeuvreAccount, setOeuvreAccount] = useState<any>({
    currentBalance: 9850,
    initialBalance: 6500,
    transactions: [],
  });
  const [adminAccount, setAdminAccount] = useState<any>({
    currentBalance: 3950,
    initialBalance: 2400,
    transactions: [],
  });
  const [members, setMembers] = useState<any[]>([]);

  const fetchTreasury = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/members?clubSlug=lions-paris-doyen");
      const data = await res.json();
      if (data.members) setMembers(data.members);

      // In real-world, could be dedicated endpoint or combined
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTreasury();
  }, []);

  const openAddModal = (accountType: "OEUVRE" | "ADMINISTRATIVE") => {
    setModalDefaultAccount(accountType);
    setIsModalOpen(true);
  };

  const exportGrandLivreCSV = () => {
    const headers = "Caisse,Date,Type,Categorie,Description,Montant\n";
    const oeuvreRows = (oeuvreAccount.transactions || []).map((t: any) =>
      `"Caisse Oeuvre","${formatDateTime(t.date)}","${t.type}","${t.category}","${t.description}","${t.amount}"`
    );
    const adminRows = (adminAccount.transactions || []).map((t: any) =>
      `"Caisse Admin","${formatDateTime(t.date)}","${t.type}","${t.category}","${t.description}","${t.amount}"`
    );

    const blob = new Blob([headers + [...oeuvreRows, ...adminRows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "grand-livre-bi-caisse-lions-paris.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppShell
      clubName="Lions Club Paris Doyen"
      clubType="LIONS"
      mandateLabel="2025-2026"
      oeuvreBalance={oeuvreAccount.currentBalance}
      adminBalance={adminAccount.currentBalance}
    >
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Wallet className="h-6 w-6 text-blue-900" />
              Trésorerie Bi-Caisse & Cotisations
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Séparation comptable stricte exigée par les statuts des clubs de service.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportGrandLivreCSV}
              className="text-xs h-9 gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              Export Grand Livre
            </Button>
            <Button
              variant="oeuvre"
              size="sm"
              onClick={() => openAddModal("OEUVRE")}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              + Opération Œuvre
            </Button>
            <Button
              variant="admin"
              size="sm"
              onClick={() => openAddModal("ADMINISTRATIVE")}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              + Opération Admin
            </Button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
            <button
              onClick={() => setActiveTab("general")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "general"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Grand Livre Bi-Caisse
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "analytics"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Analyses & Graphiques
            </button>
            <button
              onClick={() => setActiveTab("dues")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === "dues"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              Cotisations Membres
            </button>
          </div>
        </div>

        {/* TAB 1: Grand Livre Bi-Caisse */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 🟢 CAISSE ŒUVRE */}
            <div className="space-y-4">
              <Card className="border-l-4 border-l-emerald-500 bg-white shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="oeuvre">Caisse Œuvre (Caritative)</Badge>
                    <span className="text-xs font-semibold text-emerald-700">100% Dons & Actions</span>
                  </div>
                  <CardTitle className="text-2xl font-bold text-slate-900 mt-2">
                    {formatCurrency(oeuvreAccount.currentBalance)}
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-500">
                    Solde d'ouverture du mandat : {formatCurrency(oeuvreAccount.initialBalance)}
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-bold text-slate-900">
                      Écritures Caisse Œuvre
                    </CardTitle>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openAddModal("OEUVRE")}
                      className="text-xs h-7 text-emerald-700 font-semibold"
                    >
                      + Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900">Vente aux enchères d'art contemporain</div>
                        <div className="text-[11px] text-slate-400">Collecte & Action Caritative • 15 nov. 2025</div>
                      </div>
                      <div className="font-bold text-emerald-700">+4 200 000 Ar</div>
                    </div>
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900">Mécénat entreprise pour la santé visuelle</div>
                        <div className="text-[11px] text-slate-400">Don Entreprise Partenaire • 05 déc. 2025</div>
                      </div>
                      <div className="font-bold text-emerald-700">+1 500 000 Ar</div>
                    </div>
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900">Financement consultations et verres d'enfants</div>
                        <div className="text-[11px] text-slate-400">Versement Bénéficiaire • 20 janv. 2026</div>
                      </div>
                      <div className="font-bold text-amber-700">-2 350 000 Ar</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 🔵 CAISSE ADMINISTRATIVE */}
            <div className="space-y-4">
              <Card className="border-l-4 border-l-blue-600 bg-white shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="admin">Caisse Administrative (Club)</Badge>
                    <span className="text-xs font-semibold text-blue-700">Cotisations & Fonctionnement</span>
                  </div>
                  <CardTitle className="text-2xl font-bold text-slate-900 mt-2">
                    {formatCurrency(adminAccount.currentBalance)}
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-500">
                    Solde d'ouverture du mandat : {formatCurrency(adminAccount.initialBalance)}
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-bold text-slate-900">
                      Écritures Caisse Admin
                    </CardTitle>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openAddModal("ADMINISTRATIVE")}
                      className="text-xs h-7 text-blue-700 font-semibold"
                    >
                      + Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900">Cotisations 1er semestre (8 membres)</div>
                        <div className="text-[11px] text-slate-400">Cotisations Annuelles • 10 sept. 2025</div>
                      </div>
                      <div className="font-bold text-blue-700">+2 880 000 Ar</div>
                    </div>
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900">Per capita Lions International & District</div>
                        <div className="text-[11px] text-slate-400">Cotisations Internationales • 01 oct. 2025</div>
                      </div>
                      <div className="font-bold text-slate-900">-720 000 Ar</div>
                    </div>
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900">Dîner de fin d'année statutaire</div>
                        <div className="text-[11px] text-slate-400">Repas & Réunions • 18 déc. 2025</div>
                      </div>
                      <div className="font-bold text-slate-900">-610 000 Ar</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: Analyses & Graphiques Recharts */}
        {activeTab === "analytics" && (
          <TreasuryCharts
            oeuvreBalance={oeuvreAccount.currentBalance}
            adminBalance={adminAccount.currentBalance}
          />
        )}

        {/* TAB 3: Gestion des Cotisations */}
        {activeTab === "dues" && (
          <DuesManager members={members} onUpdate={fetchTreasury} />
        )}
      </div>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchTreasury}
        defaultAccountType={modalDefaultAccount}
      />
    </AppShell>
  );
}
