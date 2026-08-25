"use client";

import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Building,
  Plus,
  Coins,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface BiCaisseWidgetProps {
  oeuvreBalance: number;
  oeuvreIncome: number;
  oeuvreExpense: number;
  adminBalance: number;
  adminIncome: number;
  adminExpense: number;
  currency?: string;
}

export function BiCaisseWidget({
  oeuvreBalance = 9850000,
  oeuvreIncome = 5700000,
  oeuvreExpense = 2350000,
  adminBalance = 3950000,
  adminIncome = 2880000,
  adminExpense = 1330000,
  currency = "MGA",
}: BiCaisseWidgetProps) {
  const totalFunds = oeuvreBalance + adminBalance;

  return (
    <div className="space-y-4">
      {/* Top Banner with Total and Principle reminder */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-slate-900 to-blue-950 p-4 rounded-xl text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-white/10 text-amber-400">
            <Coins className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs text-slate-300 font-medium">Trésorerie Totale du Club</div>
            <div className="text-2xl font-bold text-white tracking-tight">
              {formatCurrency(totalFunds, currency)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="gold" className="text-xs">
            Règle d'or : Séparation Stricte des Caisses
          </Badge>
          <Link href="/treasury">
            <Button size="sm" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white h-8 text-xs">
              Détails & Saisies
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* The Two Distinct Fund Accounts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 🟢 CAISSE ŒUVRE */}
        <Card className="border-l-4 border-l-emerald-500 bg-white hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="oeuvre">Caisse Œuvre (Caritative)</Badge>
                  <span className="text-[11px] text-emerald-700 font-medium">100% Dons & Actions</span>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 mt-2">
                  {formatCurrency(oeuvreBalance, currency)}
                </CardTitle>
                <CardDescription className="text-xs text-slate-500 mt-0.5">
                  Réservée exclusivement aux bénéficiaires et actions sociales
                </CardDescription>
              </div>
              <div className="p-2 rounded-full bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <ArrowUpRight className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Recettes : <strong className="text-emerald-700 font-semibold">{formatCurrency(oeuvreIncome, currency)}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <ArrowDownRight className="h-4 w-4 text-amber-600 shrink-0" />
                <span>Versements : <strong className="text-slate-900 font-semibold">{formatCurrency(oeuvreExpense, currency)}</strong></span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <Link href="/treasury" className="w-full">
                <Button size="sm" variant="oeuvre" className="w-full text-xs h-8">
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Action / Don Caritatif
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* 🔵 CAISSE ADMINISTRATIVE */}
        <Card className="border-l-4 border-l-blue-600 bg-white hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="admin">Caisse Administrative (Club)</Badge>
                  <span className="text-[11px] text-blue-700 font-medium">Cotisations & Fonctionnement</span>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 mt-2">
                  {formatCurrency(adminBalance, currency)}
                </CardTitle>
                <CardDescription className="text-xs text-slate-500 mt-0.5">
                  Gestion interne : repas de club, assurances, cotisations de district
                </CardDescription>
              </div>
              <div className="p-2 rounded-full bg-blue-50 text-blue-600">
                <Building className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <ArrowUpRight className="h-4 w-4 text-blue-600 shrink-0" />
                <span>Cotisations : <strong className="text-blue-700 font-semibold">{formatCurrency(adminIncome, currency)}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <ArrowDownRight className="h-4 w-4 text-slate-500 shrink-0" />
                <span>Charges : <strong className="text-slate-900 font-semibold">{formatCurrency(adminExpense, currency)}</strong></span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <Link href="/treasury" className="w-full">
                <Button size="sm" variant="admin" className="w-full text-xs h-8">
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Dépense / Recette Admin
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
