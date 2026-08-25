"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MeetingModal } from "@/components/meetings/meeting-modal";
import { AttendanceSheet } from "@/components/meetings/attendance-sheet";
import { PvAiGenerator } from "@/components/meetings/pv-ai-generator";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  FileText,
  Users,
  Plus,
  CalendarDays,
  Utensils,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { formatDateTime } from "@/lib/utils";

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"ALL" | "UPCOMING" | "PAST">("ALL");

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [attendanceMeeting, setAttendanceMeeting] = useState<any | null>(null);
  const [pvMeeting, setPvMeeting] = useState<any | null>(null);

  const fetchMeetings = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/meetings?clubSlug=lions-paris-doyen");
      const data = await res.json();
      if (data.meetings) {
        setMeetings(data.meetings);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  const filteredMeetings = meetings.filter((m) => {
    const isPast = new Date(m.scheduledAt) < new Date();
    if (filter === "UPCOMING") return !isPast;
    if (filter === "PAST") return isPast;
    return true;
  });

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel="2025-2026">
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="h-6 w-6 text-blue-900" />
              Réunions, Présences & PV par IA
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Planning des réunions statutaires, feuilles d'émargement et procès-verbaux automatisés.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="gold"
              size="sm"
              onClick={() => setIsCreateOpen(true)}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              Programmer une Réunion
            </Button>
          </div>
        </div>

        {/* Filters Toolbar */}
        <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
            <button
              onClick={() => setFilter("ALL")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                filter === "ALL"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Toutes ({meetings.length})
            </button>
            <button
              onClick={() => setFilter("UPCOMING")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                filter === "UPCOMING"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              À venir
            </button>
            <button
              onClick={() => setFilter("PAST")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                filter === "PAST"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Historique & PV
            </button>
          </div>
        </div>

        {/* Meetings List */}
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            Chargement des réunions du club...
          </div>
        ) : filteredMeetings.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-white border border-slate-200 text-xs text-slate-500">
            Aucune réunion dans cette catégorie.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMeetings.map((m) => {
              const isPast = new Date(m.scheduledAt) < new Date();
              const attendances = m.attendances || [];
              const presentCount = attendances.filter((a: any) => a.status === "PRESENT").length;
              const totalCount = attendances.length || 15;

              return (
                <Card key={m.id} className="border-slate-200 shadow-sm hover:shadow-md transition">
                  <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={m.type === "STATUTORY" ? "lions" : "secondary"}>
                          {m.type === "STATUTORY" ? "Réunion Statutaire" : "Réunion de Bureau"}
                        </Badge>
                        <Badge variant={isPast ? "outline" : "success"}>
                          {isPast ? "Terminée" : "À venir"}
                        </Badge>
                      </div>

                      <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDateTime(m.scheduledAt)}
                      </div>
                    </div>

                    <CardTitle className="text-base font-bold text-slate-900 mt-2">
                      {m.title}
                    </CardTitle>
                    {m.location && (
                      <CardDescription className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                        <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        {m.location} {m.address ? `(${m.address})` : ""}
                      </CardDescription>
                    )}
                  </CardHeader>

                  <CardContent className="space-y-4 pt-0">
                    {m.agenda && (
                      <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700 font-mono whitespace-pre-line border border-slate-100">
                        {m.agenda}
                      </div>
                    )}

                    {/* PV Banner if already generated */}
                    {m.minutes ? (
                      <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                            <Sparkles className="h-4 w-4 text-amber-500" />
                            <span>Procès-Verbal Officiel Prêt</span>
                            <Badge variant="success" className="text-[10px] h-4">Approuvé</Badge>
                          </div>
                          <span className="text-[11px] text-slate-500">
                            Signé : {m.minutes.approvedBy}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 line-clamp-2">
                          {m.minutes.contentMd.split("\n")[0]}
                        </p>
                        <div className="pt-2 flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setPvMeeting(m)}
                            className="text-xs h-7 gap-1.5 text-blue-900"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            Ouvrir dans le Studio PV IA
                          </Button>
                        </div>
                      </div>
                    ) : null}

                    {/* Action buttons row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setAttendanceMeeting(m)}
                          className="text-xs h-8 gap-1.5"
                        >
                          <Users className="h-3.5 w-3.5 text-emerald-600" />
                          Feuille d'émargement ({presentCount}/{totalCount})
                        </Button>
                      </div>

                      <Button
                        size="sm"
                        variant={m.minutes ? "outline" : "gold"}
                        onClick={() => setPvMeeting(m)}
                        className="text-xs h-8 gap-1.5 font-bold"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {m.minutes ? "Modifier le PV (IA)" : "Rédiger le PV avec l'IA"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      <MeetingModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSuccess={fetchMeetings}
      />

      <AttendanceSheet
        meeting={attendanceMeeting}
        isOpen={!!attendanceMeeting}
        onClose={() => setAttendanceMeeting(null)}
        onUpdate={fetchMeetings}
      />

      <PvAiGenerator
        meeting={pvMeeting}
        isOpen={!!pvMeeting}
        onClose={() => setPvMeeting(null)}
        onSuccess={fetchMeetings}
      />
    </AppShell>
  );
}
