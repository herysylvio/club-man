"use client";

import Link from "next/link";
import { Heart, Target, Users2, Sparkles, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface CampaignWidgetProps {
  title?: string;
  description?: string;
  targetAmount?: number;
  raisedAmount?: number;
  partners?: string;
}

export function CampaignWidget({
  title = "Opération Santé Visuelle & Équipement Enfants 2026",
  description = "Dépistage et fourniture de lunettes et soins ophtalmologiques pour 250 enfants scolarisés.",
  targetAmount = 12000000,
  raisedAmount = 7850000,
  partners = "Partenaires Locaux, Mairie, Clinique Ophtalmologique",
}: CampaignWidgetProps) {
  const percent = Math.round((raisedAmount / targetAmount) * 100);

  return (
    <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="oeuvre" className="gap-1">
              <Heart className="h-3 w-3 fill-emerald-600" />
              Action Phare en Cours
            </Badge>
          </div>
          <Badge variant="outline" className="text-xs">
            {percent}% Atteint
          </Badge>
        </div>
        <CardTitle className="text-base font-bold text-slate-900 mt-2">
          {title}
        </CardTitle>
        <CardDescription className="text-xs text-slate-500 line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-2xl font-bold text-emerald-700">
              {formatCurrency(raisedAmount)}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Objectif {formatCurrency(targetAmount)}
            </span>
          </div>
          <Progress value={percent} indicatorClassName="bg-emerald-600" />
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-100 p-2.5 text-xs text-slate-600 flex items-start gap-2">
          <Users2 className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
          <div>
            <strong className="text-slate-900">Partenaires associés :</strong> {partners}
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <Button size="sm" variant="oeuvre" className="text-xs h-8">
            Enregistrer un don reçu
          </Button>
          <Link href="/campaigns" className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center">
            Voir les actions
            <ChevronRight className="h-3 w-3 ml-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
