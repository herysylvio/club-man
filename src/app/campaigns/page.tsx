"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CampaignModal } from "@/components/campaigns/campaign-modal";
import {
  HeartHandshake,
  Plus,
  Target,
  Calendar,
  Building,
  CheckCircle2,
  Users,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "COMPLETED">("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/campaigns?clubSlug=lions-paris-doyen");
      const data = await res.json();
      if (data.campaigns) {
        setCampaigns(data.campaigns);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const totalRaised = campaigns.reduce((sum, c) => sum + c.raisedAmount, 0) || 7850000;
  const totalTarget = campaigns.reduce((sum, c) => sum + c.targetAmount, 0) || 12000000;

  const filteredCampaigns = campaigns.filter((c) => {
    if (filter === "ACTIVE") return c.status === "ACTIVE";
    if (filter === "COMPLETED") return c.status === "COMPLETED";
    return true;
  });

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel="2025-2026">
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <HeartHandshake className="h-6 w-6 text-emerald-600" />
              Actions Sociales & Levées de Fonds
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Pilotage des actions de bienfaisance et des mécénats financés par la Caisse Œuvre.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="oeuvre"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              Nouvelle Action Caritative
            </Button>
          </div>
        </div>

        {/* Global Impact Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-emerald-200 bg-emerald-50/40 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-slate-900">
                  {formatCurrency(totalRaised)}
                </div>
                <div className="text-xs text-emerald-800 font-medium">
                  Fonds collectés sur le mandat ({Math.round((totalRaised / totalTarget) * 100)}%)
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-900">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-slate-900">250+</div>
                <div className="text-xs text-slate-500">Bénéficiaires directs soutenus</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                <Building className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-slate-900">4 Partenaires</div>
                <div className="text-xs text-slate-500">Entreprises & Mairies mécènes</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2 text-xs">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              filter === "ALL"
                ? "bg-slate-900 text-white"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Toutes les actions ({campaigns.length})
          </button>
          <button
            onClick={() => setFilter("ACTIVE")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              filter === "ACTIVE"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            En cours
          </button>
        </div>

        {/* Campaign Cards List */}
        {loading ? (
          <div className="p-10 text-center text-xs text-slate-500">Chargement des actions...</div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-xl border border-slate-200 shadow-sm space-y-3">
            <HeartHandshake className="h-10 w-10 text-slate-300 mx-auto" />
            <div className="text-sm font-bold text-slate-700">Aucune action caritative enregistrée</div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Lancez votre première levée de fonds ou action sociale rattachée à la Caisse Œuvre.
            </p>
            <Button size="sm" variant="oeuvre" onClick={() => setIsModalOpen(true)} className="text-xs">
              + Créer une action
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCampaigns.map((c) => {
              const percent = Math.min(Math.round((c.raisedAmount / c.targetAmount) * 100), 100);

              return (
                <Card key={c.id} className="border-slate-200 hover:shadow-md transition flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="oeuvre" className="text-[10px]">
                        Caisse Œuvre (100% Caritatif)
                      </Badge>
                      <Badge
                        variant={c.status === "ACTIVE" ? "success" : "secondary"}
                        className="text-[10px]"
                      >
                        {c.status === "ACTIVE" ? "En cours" : "Clôturée"}
                      </Badge>
                    </div>

                    <CardTitle className="text-base font-bold text-slate-900 mt-2">
                      {c.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {c.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-bold text-emerald-800 text-sm">
                          {formatCurrency(c.raisedAmount)}
                        </span>
                        <span className="text-slate-500">
                          Objectif : {formatCurrency(c.targetAmount)} ({percent}%)
                        </span>
                      </div>
                      <Progress value={percent} className="h-2.5 bg-slate-100" />
                    </div>

                    {/* Meta info */}
                    <div className="text-xs text-slate-600 space-y-1.5 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Période
                        </span>
                        <span className="font-medium text-slate-700">
                          {formatDate(c.startDate)} {c.endDate && `au ${formatDate(c.endDate)}`}
                        </span>
                      </div>

                      {c.partnerNames && (
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 flex items-center gap-1">
                            <Building className="h-3 w-3" />
                            Partenaires
                          </span>
                          <span className="font-medium text-slate-700 truncate max-w-[200px]">
                            {c.partnerNames}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <CampaignModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchCampaigns}
      />
    </AppShell>
  );
}
