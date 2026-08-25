"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RolloverWizard } from "@/components/mandate/rollover-wizard";
import { AnnualReportDialog } from "@/components/mandate/annual-report-dialog";
import {
  Settings,
  CalendarDays,
  ShieldAlert,
  Archive,
  RefreshCw,
  CheckCircle2,
  Users,
  Building,
  History,
  Lock,
  Download,
  Award,
  Printer,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function MandatePage() {
  const [isRolloverOpen, setIsRolloverOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [club, setClub] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedArchive, setSelectedArchive] = useState<any | null>(null);

  const fetchClub = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/members?clubSlug=lions-paris-doyen");
      const data = await res.json();
      if (data) {
        setClub(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClub();
  }, []);

  const members = club?.members || [];
  const currentMandate = club?.mandate || {
    label: "2025-2026",
    startDate: new Date("2025-07-01"),
    endDate: new Date("2026-06-30"),
    motto: "Transmettre l'espoir par l'action collective",
  };

  const archivedMandates = [
    {
      id: "mand-2024",
      label: "2024-2025",
      startDate: new Date("2024-07-01"),
      endDate: new Date("2025-06-30"),
      presidentName: "Henri de Guise",
      motto: "Servir avec fierté et fraternité",
      oeuvreFinalBalance: 6500,
      adminFinalBalance: 2400,
      meetingsCount: 18,
      pvCount: 18,
    },
    {
      id: "mand-2023",
      label: "2023-2024",
      startDate: new Date("2023-07-01"),
      endDate: new Date("2024-06-30"),
      presidentName: "Claire Vasseur",
      motto: "L'amitié au cœur de nos actions",
      oeuvreFinalBalance: 5200,
      adminFinalBalance: 1900,
      meetingsCount: 17,
      pvCount: 17,
    },
  ];

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel={currentMandate.label}>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Settings className="h-6 w-6 text-blue-900" />
              Administration & Passation de Mandat
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Gestion du cycle annuel de mandat et transition automatisée en 1 clic sans perte de données.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsReportOpen(true)}
              className="text-xs h-9 gap-1.5 font-semibold text-slate-700"
            >
              <Printer className="h-3.5 w-3.5" />
              Bilan Annuel Officiel
            </Button>
            <Button
              variant="gold"
              size="sm"
              onClick={() => setIsRolloverOpen(true)}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Passation de Pouvoirs (Rollover)
            </Button>
          </div>
        </div>

        {/* Current Active Mandate Card */}
        <Card className="border-amber-300 bg-amber-50/30 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="gold">Mandat en Exercice</Badge>
                <span className="text-lg font-bold text-amber-950">
                  Mandat {currentMandate.label}
                </span>
              </div>
              <Badge variant="success">Actif</Badge>
            </div>
            <CardDescription className="text-xs text-slate-600 mt-1">
              Période officielle : {formatDate(currentMandate.startDate)} au {formatDate(currentMandate.endDate)}
              {currentMandate.motto && ` • Devise : "${currentMandate.motto}"`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                <span>Bureau du Mandat Actuel</span>
                <span className="text-[11px] text-blue-900 font-semibold">{members.length} membres rattachés</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="rounded-lg bg-slate-50 p-3 text-xs border border-slate-100">
                  <div className="text-[11px] font-semibold text-blue-900">Président de Club</div>
                  <div className="font-bold text-slate-900 mt-0.5">Jean-Pierre Delamare</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-xs border border-slate-100">
                  <div className="text-[11px] font-semibold text-blue-900">Secrétaire Général</div>
                  <div className="font-bold text-slate-900 mt-0.5">Sophie Berthelot</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-xs border border-slate-100">
                  <div className="text-[11px] font-semibold text-blue-900">Trésorier Principal</div>
                  <div className="font-bold text-slate-900 mt-0.5">Marc de Montmirail</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-xs border border-slate-100">
                  <div className="text-[11px] font-semibold text-blue-900">Chef du Protocole</div>
                  <div className="font-bold text-slate-900 mt-0.5">Claire Vasseur</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rollover Callout Card */}
        <Card className="border-blue-300 bg-gradient-to-r from-blue-900 to-slate-900 text-white shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-amber-400" />
              <CardTitle className="text-lg font-bold text-white">
                Préparer le Passage de Mandat (Ex: 2026-2027)
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-slate-300">
              Procédure guidée de transition annuelle : clôture propre de l'exercice, report automatique des soldes des 2 Caisses et passation des accès au bureau élu.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-0">
            <div className="text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Conservation intégrale de l'historique financier et de tous les PV</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Reconduction automatique du tableau des membres actifs</span>
              </div>
            </div>

            <Button
              variant="gold"
              onClick={() => setIsRolloverOpen(true)}
              className="text-xs font-bold shrink-0"
            >
              Lancer la Passation de Mandat
            </Button>
          </CardContent>
        </Card>

        {/* Mandate Archives Browser */}
        <Card className="border-slate-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-slate-500" />
                <CardTitle className="text-sm font-bold text-slate-900">
                  Historique des Mandats Archivés ({archivedMandates.length})
                </CardTitle>
              </div>
              <span className="text-xs text-slate-400">Archives inaltérables</span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {archivedMandates.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedArchive(m)}
                  className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer text-xs transition"
                >
                  <div>
                    <div className="font-bold text-slate-900 flex items-center gap-2">
                      <span>Mandat {m.label}</span>
                      <Badge variant="outline" className="text-[10px]">Présidence {m.presidentName}</Badge>
                    </div>
                    <div className="text-slate-500 text-[11px] mt-0.5">
                      {formatDate(m.startDate)} - {formatDate(m.endDate)} • {m.meetingsCount} réunions & {m.pvCount} PV archivés
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-blue-900">
                      Consulter le bilan archivé →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rollover Wizard Modal */}
      <RolloverWizard
        isOpen={isRolloverOpen}
        onClose={() => setIsRolloverOpen(false)}
        onSuccess={fetchClub}
        currentMandateLabel={currentMandate.label}
        oeuvreBalance={9850000}
        adminBalance={3950000}
        members={members}
      />

      {/* Annual Report Dialog Modal */}
      <AnnualReportDialog
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        clubName="Lions Club Paris Doyen"
        clubType="LIONS"
        mandateLabel={currentMandate.label}
        oeuvreBalance={9850000}
        adminBalance={3950000}
      />

      {/* Archive Detail Dialog */}
      {selectedArchive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <Badge variant="lions" className="text-xs">
                Archive Officielle du Mandat {selectedArchive.label}
              </Badge>
              <Button size="sm" variant="ghost" onClick={() => setSelectedArchive(null)} className="h-7 text-xs">
                Fermer
              </Button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <h2 className="text-base font-bold text-slate-900">
                Présidence {selectedArchive.presidentName}
              </h2>
              <p className="italic text-slate-500">&ldquo;{selectedArchive.motto}&rdquo;</p>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <div className="font-bold text-slate-900">Soldes de Clôture Déposés :</div>
                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <div>Caisse Œuvre : <strong className="text-emerald-700">{selectedArchive.oeuvreFinalBalance} €</strong></div>
                  <div>Caisse Admin : <strong className="text-blue-700">{selectedArchive.adminFinalBalance} €</strong></div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 text-slate-700">
                <div>Activité : <strong>{selectedArchive.meetingsCount} réunions tenues</strong></div>
                <div>Procès-verbaux : <strong>{selectedArchive.pvCount} PV validés et numérisés</strong></div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 mt-4">
              <Button size="sm" variant="primary" onClick={() => setSelectedArchive(null)} className="text-xs">
                Fermer l'Archive
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
