"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Utensils,
  CheckCircle2,
  XCircle,
  Users,
  Sparkles,
  FileText,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatDateTime, formatRelativeDays } from "@/lib/utils";

interface NextMeetingWidgetProps {
  meeting?: {
    id: string;
    title: string;
    type: string;
    scheduledAt: Date | string;
    location?: string | null;
    address?: string | null;
    mealCost?: number | null;
    agenda?: string | null;
    attendancesCount?: number;
    presentCount?: number;
  };
}

export function NextMeetingWidget({
  meeting = {
    id: "sample-1",
    title: "Dîner Statutaire & Conférence : 'L'IA au service de la santé visuelle'",
    type: "STATUTORY",
    scheduledAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Salon Pourpre - Hôtel Le Méridien Étoile",
    address: "81 Boulevard Gouvion-Saint-Cyr, 75017 Paris",
    mealCost: 45.0,
    attendancesCount: 18,
    presentCount: 14,
    agenda: "19h30: Accueil Protocole - 20h00: Conférence - 21h00: Dîner - 22h30: Point Vente de Jacinthes",
  },
}: NextMeetingWidgetProps) {
  const [rsvpStatus, setRsvpStatus] = useState<"PRESENT" | "EXCUSED" | null>("PRESENT");

  return (
    <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="bg-slate-50/70 pb-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="lions">Réunion Statutaire</Badge>
            <span className="text-xs font-semibold text-amber-700">
              {formatRelativeDays(meeting.scheduledAt)}
            </span>
          </div>
          <Link href="/meetings" className="text-xs font-medium text-blue-900 hover:underline flex items-center">
            Voir le calendrier
            <ChevronRight className="h-3 w-3 ml-0.5" />
          </Link>
        </div>
        <CardTitle className="text-base font-bold text-slate-900 mt-1 line-clamp-1">
          {meeting.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-5 space-y-4">
        {/* Info badges row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-900 shrink-0" />
            <span className="font-medium text-slate-900">
              {formatDateTime(meeting.scheduledAt)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
            <span className="truncate">{meeting.location}</span>
          </div>
          {meeting.mealCost ? (
            <div className="flex items-center gap-2">
              <Utensils className="h-4 w-4 text-slate-500 shrink-0" />
              <span>Repas : <strong>{meeting.mealCost} €</strong> / pers.</span>
            </div>
          ) : null}
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              <strong>{meeting.presentCount || 14}</strong> confirmés sur {meeting.attendancesCount || 18} membres
            </span>
          </div>
        </div>

        {/* Quick RSVP Box */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-slate-900">Votre présence :</div>
            <div className="text-[11px] text-slate-500">Aidez le protocole à calibrer les repas</div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={rsvpStatus === "PRESENT" ? "primary" : "outline"}
              onClick={() => setRsvpStatus("PRESENT")}
              className="text-xs h-8 gap-1.5"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Je participe
            </Button>
            <Button
              size="sm"
              variant={rsvpStatus === "EXCUSED" ? "destructive" : "outline"}
              onClick={() => setRsvpStatus("EXCUSED")}
              className="text-xs h-8 gap-1.5"
            >
              <XCircle className="h-3.5 w-3.5" />
              Excusé
            </Button>
          </div>
        </div>

        {/* PV & Actions row */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>Génération du PV assistée par IA disponible</span>
          </div>
          <Link href="/meetings">
            <Button size="sm" variant="ghost" className="h-7 text-xs text-blue-900 font-semibold gap-1">
              <FileText className="h-3.5 w-3.5" />
              Ordre du jour & PV
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
