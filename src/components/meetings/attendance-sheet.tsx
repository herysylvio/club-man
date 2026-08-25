"use client";

import { useState } from "react";
import {
  UserCheck,
  UserX,
  Clock,
  UserPlus,
  Check,
  ShieldCheck,
  AlertTriangle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AttendanceSheetProps {
  meeting: any;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function AttendanceSheet({
  meeting,
  isOpen,
  onClose,
  onUpdate,
}: AttendanceSheetProps) {
  const [attendances, setAttendances] = useState<any[]>(meeting?.attendances || []);
  const [guestName, setGuestName] = useState("");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  if (!isOpen || !meeting) return null;

  const totalMembers = attendances.length || 1;
  const presentCount = attendances.filter((a) => a.status === "PRESENT").length;
  const excusedCount = attendances.filter((a) => a.status === "EXCUSED").length;
  const quorumPercent = Math.round((presentCount / totalMembers) * 100);
  const isQuorumReached = quorumPercent >= 50;

  const handleStatusChange = async (attendanceId: string, membershipId: string, status: string, note?: string) => {
    setLoadingId(attendanceId);
    try {
      const res = await fetch(`/api/meetings/${meeting.id}/attendance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          membershipId,
          status,
          note,
        }),
      });

      if (res.ok) {
        setAttendances((prev) =>
          prev.map((a) => (a.id === attendanceId ? { ...a, status, note } : a))
        );
        onUpdate();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingId(null);
    }
  };

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    try {
      const res = await fetch(`/api/meetings/${meeting.id}/attendance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          status: "GUEST",
        }),
      });

      if (res.ok) {
        setGuestName("");
        onUpdate();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Feuille d'Émargement & Quorum
              </h2>
              <Badge
                variant={isQuorumReached ? "success" : "destructive"}
                className="text-[10px]"
              >
                {isQuorumReached ? "Quorum Atteint" : "Quorum Non Atteint"}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 truncate max-w-md">
              {meeting.title}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quorum Summary Banner */}
        <div className="my-3 grid grid-cols-3 gap-2 text-center text-xs shrink-0">
          <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-2">
            <div className="text-emerald-800 font-bold text-base">{presentCount}</div>
            <div className="text-[11px] text-emerald-600 font-medium">Présents ({quorumPercent}%)</div>
          </div>
          <div className="rounded-lg bg-amber-50 border border-amber-100 p-2">
            <div className="text-amber-800 font-bold text-base">{excusedCount}</div>
            <div className="text-[11px] text-amber-600 font-medium">Excusés</div>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-100 p-2">
            <div className="text-slate-800 font-bold text-base">{totalMembers}</div>
            <div className="text-[11px] text-slate-500 font-medium">Inscrits au Club</div>
          </div>
        </div>

        {/* Members Attendance List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 divide-y divide-slate-100">
          {attendances.map((att) => {
            const userName = att.membership?.user?.fullName || att.guestName || "Invité";
            const currentStatus = att.status;

            return (
              <div
                key={att.id}
                className="flex items-center justify-between py-2.5 px-1 hover:bg-slate-50 rounded-lg text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-900 text-white text-xs">
                      {userName
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-slate-900">{userName}</div>
                    {att.note && (
                      <div className="text-[11px] text-amber-700 italic">
                        Note : {att.note}
                      </div>
                    )}
                  </div>
                </div>

                {/* Status Switcher Buttons */}
                <div className="flex items-center gap-1.5">
                  <Button
                    size="sm"
                    variant={currentStatus === "PRESENT" ? "oeuvre" : "outline"}
                    onClick={() =>
                      handleStatusChange(att.id, att.membershipId, "PRESENT")
                    }
                    className="h-7 px-2.5 text-xs"
                  >
                    <UserCheck className="h-3 w-3 mr-1" />
                    Présent
                  </Button>

                  <Button
                    size="sm"
                    variant={currentStatus === "EXCUSED" ? "destructive" : "outline"}
                    onClick={() =>
                      handleStatusChange(att.id, att.membershipId, "EXCUSED", "Excusé")
                    }
                    className="h-7 px-2.5 text-xs"
                  >
                    <UserX className="h-3 w-3 mr-1" />
                    Excusé
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Guest Form */}
        <form onSubmit={handleAddGuest} className="pt-3 border-t border-slate-100 flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder="Ajouter un invité extérieur ou conférencier..."
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="flex-1 h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
          />
          <Button type="submit" size="sm" variant="outline" className="text-xs h-9 gap-1 font-semibold text-blue-900">
            <UserPlus className="h-3.5 w-3.5" />
            Ajouter Invité
          </Button>
        </form>
      </div>
    </div>
  );
}
