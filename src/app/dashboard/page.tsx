import Link from "next/link";
import {
  Users,
  Calendar,
  Wallet,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileText,
  CheckCircle2,
  Clock,
  Coins,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { BiCaisseWidget } from "@/components/dashboard/bi-caisse-widget";
import { NextMeetingWidget } from "@/components/dashboard/next-meeting-widget";
import { DuesWidget } from "@/components/dashboard/dues-widget";
import { CampaignWidget } from "@/components/dashboard/campaign-widget";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // Récupérer le club actif (Lions Club Paris Doyen par défaut)
  const club = await prisma.club.findFirst({
    where: { slug: "lions-paris-doyen" },
    include: {
      mandates: { where: { isCurrent: true } },
      fundAccounts: {
        include: {
          transactions: {
            orderBy: { date: "desc" },
            take: 5,
          },
        },
      },
      memberships: {
        where: { status: "ACTIVE" },
        include: { user: true },
      },
      meetings: {
        orderBy: { scheduledAt: "asc" },
        take: 3,
        include: { attendances: true },
      },
      duesPlans: {
        include: { memberDues: true },
      },
      campaigns: {
        where: { status: "ACTIVE" },
        take: 1,
      },
    },
  });

  const mandate = club?.mandates[0] || { label: "2025-2026" };
  const caisseOeuvre = club?.fundAccounts.find((a) => a.type === "OEUVRE") || {
    currentBalance: 9850,
    transactions: [],
  };
  const caisseAdmin = club?.fundAccounts.find((a) => a.type === "ADMINISTRATIVE") || {
    currentBalance: 3950,
    transactions: [],
  };

  const nextMeeting = club?.meetings.find((m) => new Date(m.scheduledAt) >= new Date()) || club?.meetings[0];
  const activeCampaign = club?.campaigns[0];

  const allTransactions = [
    ...(caisseOeuvre.transactions || []).map((t) => ({ ...t, accountType: "OEUVRE" as const })),
    ...(caisseAdmin.transactions || []).map((t) => ({ ...t, accountType: "ADMINISTRATIVE" as const })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 6);

  return (
    <AppShell
      clubName={club?.name || "Lions Club Paris Doyen"}
      clubType={club?.type || "LIONS"}
      mandateLabel={mandate.label}
      oeuvreBalance={caisseOeuvre.currentBalance}
      adminBalance={caisseAdmin.currentBalance}
    >
      <div className="space-y-6">
        {/* Welcome & Motto Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">
                Bienvenue sur l'espace du Club
              </h1>
              <Badge variant="lions" className="text-xs">Lions Club</Badge>
            </div>
            <p className="text-xs text-slate-500 mt-1 italic">
              Devise du club : &ldquo;{club?.motto || "Nous Servons (We Serve)"}&rdquo; • Mandat {mandate.label}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href="/guide">
              <Button size="sm" variant="outline" className="text-xs h-9">
                Guide des Règles
              </Button>
            </Link>
            <Link href="/treasury">
              <Button size="sm" variant="oeuvre" className="text-xs h-9 font-bold">
                + Opération Bi-Caisse
              </Button>
            </Link>
            <Link href="/meetings">
              <Button size="sm" variant="primary" className="text-xs h-9">
                Organiser une réunion
              </Button>
            </Link>
          </div>
        </div>

        {/* 1. SECTION TRÉSORERIE BI-CAISSE */}
        <BiCaisseWidget
          oeuvreBalance={caisseOeuvre.currentBalance}
          oeuvreIncome={5700000}
          oeuvreExpense={2350000}
          adminBalance={caisseAdmin.currentBalance}
          adminIncome={2880000}
          adminExpense={1330000}
          currency="MGA"
        />

        {/* 2. SECTION CENTRALE : PROCHAINE RÉUNION & COTISATIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NextMeetingWidget
            meeting={
              nextMeeting
                ? {
                    id: nextMeeting.id,
                    title: nextMeeting.title,
                    type: nextMeeting.type,
                    scheduledAt: nextMeeting.scheduledAt,
                    location: nextMeeting.location,
                    address: nextMeeting.address,
                    mealCost: nextMeeting.mealCost,
                    attendancesCount: nextMeeting.attendances.length || 18,
                    presentCount: nextMeeting.attendances.filter((a) => a.status === "PRESENT").length || 14,
                  }
                : undefined
            }
          />

          <DuesWidget
            totalDuesExpected={5400}
            totalDuesCollected={4320}
            paidMembersCount={12}
            partialMembersCount={2}
            overdueMembersCount={1}
            totalMembersCount={15}
          />
        </div>

        {/* 3. SECTION BASSE : ACTION CARITATIVE & DERNIÈRES TRANSACTIONS BI-CAISSE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CampaignWidget
            title={activeCampaign?.title || "Opération Chiens Guides d'Aveugles 2026"}
            description={activeCampaign?.description || "Financement complet de l'éducation d'un labrador pour un bénéficiaire d'Île-de-France."}
            targetAmount={activeCampaign?.targetAmount || 12000}
            raisedAmount={activeCampaign?.raisedAmount || 7850}
            partners={activeCampaign?.partnerNames || "BNP Paribas, Mairie du 17e"}
          />

          {/* Flux d'activité financier récent */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold text-slate-900">
                    Dernières Écritures Comptables
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-500">
                    Mouvements en temps réel par caisse
                  </CardDescription>
                </div>
                <Link href="/treasury" className="text-xs font-medium text-blue-900 hover:underline">
                  Grand livre complet →
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {allTransactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3.5 hover:bg-slate-50/80 transition text-xs">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={tx.accountType === "OEUVRE" ? "oeuvre" : "admin"}
                        className="text-[10px] h-5 px-1.5 shrink-0"
                      >
                        {tx.accountType === "OEUVRE" ? "Œuvre" : "Admin"}
                      </Badge>
                      <div>
                        <div className="font-semibold text-slate-900">{tx.description}</div>
                        <div className="text-[11px] text-slate-400">{tx.category} • {formatDateTime(tx.date)}</div>
                      </div>
                    </div>

                    <div className={`font-bold ${tx.type === "INCOME" ? "text-emerald-700" : "text-slate-800"}`}>
                      {tx.type === "INCOME" ? "+" : "-"}{formatCurrency(tx.amount)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
