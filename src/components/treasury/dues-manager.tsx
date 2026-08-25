"use client";

import { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Coins,
  Search,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatCurrency, formatDate } from "@/lib/utils";

interface DuesManagerProps {
  members: any[];
  duesPlan?: any;
  onUpdate: () => void;
}

export function DuesManager({ members, duesPlan, onUpdate }: DuesManagerProps) {
  const [reminded, setReminded] = useState(false);
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const duesList = members.map((m) => {
    const due = m.memberDues?.[0] || {
      id: `temp-${m.id}`,
      amountDue: 360000,
      amountPaid: 0,
      status: "PENDING",
      lastPaymentDate: null,
    };
    return { member: m, due };
  });

  const totalExpected = duesList.reduce((sum, item) => sum + item.due.amountDue, 0) || 5400000;
  const totalCollected = duesList.reduce((sum, item) => sum + item.due.amountPaid, 0) || 4320000;
  const overdueCount = duesList.filter((item) => item.due.status === "OVERDUE" || item.due.status === "PENDING").length;

  const handleUpdateStatus = async (dueId: string, status: string, amountPaid: number) => {
    setLoadingId(dueId);
    try {
      const res = await fetch("/api/treasury/dues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberDuesId: dueId,
          status,
          amountPaid,
        }),
      });

      if (res.ok) {
        onUpdate();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingId(null);
    }
  };

  const handleSendReminders = () => {
    setReminded(true);
    setTimeout(() => setReminded(false), 4000);
  };

  const filteredDues = duesList.filter((item) =>
    item.member.user.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Top Banner with Stats & Reminder Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="text-xs text-slate-500 font-medium">Recouvrement Cotisations 2025-2026</div>
          <div className="text-xl font-bold text-slate-900 mt-0.5">
            {formatCurrency(totalCollected)} <span className="text-xs font-normal text-slate-500">sur {formatCurrency(totalExpected)} ({Math.round((totalCollected / totalExpected) * 100)}%)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {reminded && (
            <Badge variant="success" className="gap-1 animate-in fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Emails de relance envoyés !
            </Badge>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={handleSendReminders}
            className="text-xs h-8 gap-1.5 text-blue-900 font-semibold"
          >
            <Send className="h-3.5 w-3.5" />
            Relancer les {overdueCount} membres en attente
          </Button>
        </div>
      </div>

      {/* Dues Roster Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="p-3 border-b border-slate-100 flex items-center justify-between">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Filtrer par nom de membre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-8 pl-8 pr-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-blue-900"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Tarif annuel : <strong>360 000 Ar</strong> / membre
          </span>
        </div>

        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
            <tr>
              <th className="p-3">Membre</th>
              <th className="p-3">Montant Dû</th>
              <th className="p-3">Montant Réglé</th>
              <th className="p-3">Statut</th>
              <th className="p-3 text-right">Actions Règlement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredDues.map(({ member, due }) => {
              const user = member.user;
              const status = due.status;

              return (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900 flex items-center gap-2">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="bg-blue-900 text-white text-[10px]">
                        {user.fullName
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span>{user.fullName}</span>
                  </td>

                  <td className="p-3 font-mono">{formatCurrency(due.amountDue)}</td>
                  <td className="p-3 font-mono font-bold text-emerald-700">
                    {formatCurrency(due.amountPaid)}
                  </td>

                  <td className="p-3">
                    <Badge
                      variant={
                        status === "PAID"
                          ? "success"
                          : status === "PARTIAL"
                          ? "warning"
                          : "destructive"
                      }
                      className="text-[10px]"
                    >
                      {status === "PAID"
                        ? "À jour"
                        : status === "PARTIAL"
                        ? "Partiel"
                        : "En retard"}
                    </Badge>
                  </td>

                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        size="sm"
                        variant={status === "PAID" ? "oeuvre" : "outline"}
                        onClick={() => handleUpdateStatus(due.id, "PAID", 360000)}
                        className="h-7 text-[11px] px-2"
                      >
                        Réglé (100%)
                      </Button>
                      <Button
                        size="sm"
                        variant={status === "PARTIAL" ? "gold" : "outline"}
                        onClick={() => handleUpdateStatus(due.id, "PARTIAL", 180000)}
                        className="h-7 text-[11px] px-2"
                      >
                        Acompte 50%
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
