"use client";

import {
  X,
  Mail,
  Phone,
  Calendar,
  Award,
  CheckCircle2,
  Clock,
  ShieldCheck,
  UserCheck,
  Building,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatDate } from "@/lib/utils";

interface MemberDetailDialogProps {
  member: any | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MemberDetailDialog({ member, isOpen, onClose }: MemberDetailDialogProps) {
  if (!isOpen || !member) return null;

  const user = member.user;
  const currentRole = member.mandateRoles?.[0]?.customTitle || member.mandateRoles?.[0]?.roleType || "Membre Actif";
  const dues = member.memberDues?.[0];
  const attendances = member.attendances || [];
  const presentCount = attendances.filter((a: any) => a.status === "PRESENT").length;
  const totalMeetings = attendances.length || 8;
  const attendanceRate = Math.round((presentCount / (totalMeetings || 1)) * 100) || 85;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 overflow-hidden">
        {/* Top bar with close button */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <Badge variant="lions" className="text-xs font-semibold">
            Fiche Membre Officielle
          </Badge>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mt-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <Avatar className="h-16 w-16 border-2 border-blue-900 text-lg">
            <AvatarFallback className="bg-blue-900 text-white font-bold">
              {user.fullName
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-lg font-bold text-slate-900">{user.fullName}</h2>
              <Badge variant="gold" className="text-[10px]">{currentRole}</Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{member.occupation || "Profession non renseignée"}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-2 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {user.email}
              </span>
              {user.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {user.phone}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          {/* Assiduité */}
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-emerald-600" />
                Assiduité Réunions
              </span>
              <span className="text-xs font-bold text-emerald-700">{attendanceRate}%</span>
            </div>
            <Progress value={attendanceRate} indicatorClassName="bg-emerald-600" />
            <p className="text-[11px] text-slate-400">
              {presentCount} présences enregistrées sur le mandat
            </p>
          </div>

          {/* Cotisation */}
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-blue-900" />
                Cotisation 2025-2026
              </span>
              <Badge
                variant={
                  dues?.status === "PAID"
                    ? "success"
                    : dues?.status === "PARTIAL"
                    ? "warning"
                    : "destructive"
                }
                className="text-[10px]"
              >
                {dues?.status === "PAID"
                  ? "À jour (360 000 Ar)"
                  : dues?.status === "PARTIAL"
                  ? "Partiel (180 000 Ar)"
                  : "En attente"}
              </Badge>
            </div>
            <p className="text-[11px] text-slate-500">
              {dues?.lastPaymentDate
                ? `Dernier règlement : ${formatDate(dues.lastPaymentDate)}`
                : "Échéance : 31 Mars 2026"}
            </p>
          </div>
        </div>

        {/* Club Information & Historical Mandates */}
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs space-y-1.5">
            <div className="font-bold text-slate-900">Informations Confraternelles</div>
            <div className="grid grid-cols-2 gap-2 text-slate-600">
              <div>
                Matricule Club : <strong className="text-slate-900">{member.badgeNumber || "LC-75001"}</strong>
              </div>
              <div>
                Parrain : <strong className="text-slate-900">{member.sponsorName || "Fondateur"}</strong>
              </div>
              <div>
                Date d'admission : <strong className="text-slate-900">{formatDate(member.joinedAt || new Date("2020-09-01"))}</strong>
              </div>
              <div>
                Statut : <strong className="text-emerald-700 font-semibold">{member.status}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-100">
          <a href={`mailto:${user.email}`} className="text-xs">
            <Button size="sm" variant="outline" className="gap-1.5 text-blue-900">
              <Mail className="h-3.5 w-3.5" />
              Contacter le membre
            </Button>
          </a>
          <Button size="sm" variant="primary" onClick={onClose} className="text-xs">
            Fermer
          </Button>
        </div>
      </div>
    </div>
  );
}
