"use client";

import Link from "next/link";
import { CheckCircle, Clock, AlertTriangle, Send, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

interface DuesWidgetProps {
  totalDuesExpected?: number;
  totalDuesCollected?: number;
  paidMembersCount?: number;
  partialMembersCount?: number;
  overdueMembersCount?: number;
  totalMembersCount?: number;
}

export function DuesWidget({
  totalDuesExpected = 5400000,
  totalDuesCollected = 4320000,
  paidMembersCount = 12,
  partialMembersCount = 2,
  overdueMembersCount = 1,
  totalMembersCount = 15,
}: DuesWidgetProps) {
  const percentage = Math.round((totalDuesCollected / totalDuesExpected) * 100);

  return (
    <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-bold text-slate-900">
              Cotisations du Mandat
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Campagne annuelle 2025-2026 (Échéance 31 mars)
            </CardDescription>
          </div>
          <Badge variant={percentage >= 80 ? "success" : "warning"} className="text-xs">
            {percentage}% Recouvrés
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Big numbers & progress bar */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-2xl font-bold text-slate-900">
              {formatCurrency(totalDuesCollected)}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              sur {formatCurrency(totalDuesExpected)}
            </span>
          </div>
          <Progress value={percentage} indicatorClassName="bg-blue-600" />
        </div>

        {/* Member breakdown tags */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-2">
            <div className="text-emerald-800 font-bold text-base">{paidMembersCount}</div>
            <div className="text-[11px] text-emerald-600 font-medium">À jour</div>
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-100 p-2">
            <div className="text-amber-800 font-bold text-base">{partialMembersCount}</div>
            <div className="text-[11px] text-amber-600 font-medium">Partiel</div>
          </div>

          <div className="rounded-lg bg-red-50 border border-red-100 p-2">
            <div className="text-red-800 font-bold text-base">{overdueMembersCount}</div>
            <div className="text-[11px] text-red-600 font-medium">En retard</div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-1 flex items-center justify-between">
          <Button size="sm" variant="outline" className="text-xs h-8 gap-1.5 text-blue-900">
            <Send className="h-3 w-3" />
            Relancer 1 membre
          </Button>
          <Link href="/treasury" className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center">
            Voir le détail
            <ChevronRight className="h-3 w-3 ml-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
