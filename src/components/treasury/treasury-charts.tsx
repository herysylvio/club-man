"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

interface TreasuryChartsProps {
  oeuvreBalance: number;
  adminBalance: number;
}

export function TreasuryCharts({
  oeuvreBalance = 9850000,
  adminBalance = 3950000,
}: TreasuryChartsProps) {
  // Données mensuelles du mandat en Ariary
  const monthlyData = [
    { month: "Juil", oeuvreRecettes: 1200000, oeuvreDepenses: 400000, adminRecettes: 1500000, adminDepenses: 600000 },
    { month: "Août", oeuvreRecettes: 300000, oeuvreDepenses: 0, adminRecettes: 200000, adminDepenses: 150000 },
    { month: "Sept", oeuvreRecettes: 1800000, oeuvreDepenses: 600000, adminRecettes: 2880000, adminDepenses: 720000 },
    { month: "Oct", oeuvreRecettes: 950000, oeuvreDepenses: 450000, adminRecettes: 400000, adminDepenses: 380000 },
    { month: "Nov", oeuvreRecettes: 4200000, oeuvreDepenses: 800000, adminRecettes: 350000, adminDepenses: 420000 },
    { month: "Déc", oeuvreRecettes: 1500000, oeuvreDepenses: 2350000, adminRecettes: 600000, adminDepenses: 610000 },
    { month: "Janv", oeuvreRecettes: 800000, oeuvreDepenses: 1200000, adminRecettes: 450000, adminDepenses: 300000 },
    { month: "Févr", oeuvreRecettes: 650000, oeuvreDepenses: 300000, adminRecettes: 500000, adminDepenses: 250000 },
  ];

  // Ventilation par caisse
  const caisseDistribution = [
    { name: "Caisse Œuvres Sociales (Caritatif)", value: oeuvreBalance, color: "#10b981" },
    { name: "Caisse Administrative (Club)", value: adminBalance, color: "#3b82f6" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 1. Bar Chart: Flux mensuels comparés */}
      <Card className="lg:col-span-2 border-slate-200 shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold text-slate-900">
                Flux Mensuels du Mandat (Recettes vs Dépenses)
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Comparatif des entrées et sorties par caisse sur l'exercice
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                Œuvre
              </span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-blue-700">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />
                Admin
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(val) => `${val}€`} />
                <Tooltip
                  formatter={(val: number) => [`${val.toLocaleString()} €`]}
                  contentStyle={{ backgroundColor: "#ffffff", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                />
                <Bar dataKey="oeuvreRecettes" name="Recettes Œuvre" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="adminRecettes" name="Recettes Admin" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="oeuvreDepenses" name="Dépenses Œuvre" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* 2. Pie Chart: Répartition des fonds */}
      <Card className="border-slate-200 shadow-sm flex flex-col">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-slate-900">
            Répartition Actuelle des Fonds
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Ratio Caisse Œuvre vs Caisse Administrative
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col items-center justify-center pt-2">
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={caisseDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {caisseDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: number) => [`${val.toLocaleString()} €`]}
                  contentStyle={{ backgroundColor: "#ffffff", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="w-full space-y-2 pt-2 border-t border-slate-100 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Caisse Œuvre :
              </span>
              <strong className="text-emerald-700">{formatCurrency(oeuvreBalance)} ({Math.round((oeuvreBalance / (oeuvreBalance + adminBalance)) * 100)}%)</strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                Caisse Administrative :
              </span>
              <strong className="text-blue-700">{formatCurrency(adminBalance)} ({Math.round((adminBalance / (oeuvreBalance + adminBalance)) * 100)}%)</strong>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
