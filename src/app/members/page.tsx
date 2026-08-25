"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MemberModal } from "@/components/members/member-modal";
import { MemberDetailDialog } from "@/components/members/member-detail-dialog";
import { MemberImportDialog } from "@/components/members/member-import-dialog";
import {
  Users,
  UserPlus,
  Mail,
  Phone,
  Download,
  Search,
  UploadCloud,
  LayoutGrid,
  List,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | "BOARD" | "ACTIVE">("ALL");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  // Modals state
  const [isInductOpen, setIsInductOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any | null>(null);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/members?clubSlug=lions-paris-doyen");
      const data = await res.json();
      if (data.members) {
        setMembers(data.members);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const filteredMembers = members.filter((m) => {
    const user = m.user;
    const role = m.mandateRoles?.[0]?.roleType || "MEMBER";
    const matchesSearch =
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.occupation && m.occupation.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedFilter === "BOARD") {
      return ["PRESIDENT", "SECRETARY", "TREASURER", "PROTOCOL", "VICE_PRESIDENT"].includes(role);
    }
    return true;
  });

  const exportCSV = () => {
    const headers = "Nom,Email,Telephone,Profession,Matricule,Role\n";
    const rows = filteredMembers
      .map((m) =>
        [
          `"${m.user.fullName}"`,
          `"${m.user.email}"`,
          `"${m.user.phone || ""}"`,
          `"${m.occupation || ""}"`,
          `"${m.badgeNumber || ""}"`,
          `"${m.mandateRoles?.[0]?.customTitle || m.mandateRoles?.[0]?.roleType || "Membre"}"`,
        ].join(",")
      )
      .join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "annuaire-membres-lions-paris.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel="2025-2026">
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Users className="h-6 w-6 text-blue-900" />
              Annuaire des Membres & Bureau
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {filteredMembers.length} membres sur le mandat 2025-2026 • Gestion des admissions et assiduité
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsImportOpen(true)}
              className="text-xs h-9 gap-1.5"
            >
              <UploadCloud className="h-3.5 w-3.5" />
              Import CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCSV}
              className="text-xs h-9 gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </Button>
            <Button
              variant="gold"
              size="sm"
              onClick={() => setIsInductOpen(true)}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Introniser un Membre
            </Button>
          </div>
        </div>

        {/* Filters and Search Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
          {/* Search bar */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, email, profession..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-900 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Filter Pills & View Mode */}
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
              <button
                onClick={() => setSelectedFilter("ALL")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  selectedFilter === "ALL"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Tous ({members.length})
              </button>
              <button
                onClick={() => setSelectedFilter("BOARD")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                  selectedFilter === "BOARD"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Bureau du Mandat
              </button>
            </div>

            <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-md ${
                  viewMode === "grid" ? "bg-white shadow-sm text-blue-900" : "text-slate-400"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded-md ${
                  viewMode === "table" ? "bg-white shadow-sm text-blue-900" : "text-slate-400"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content View */}
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            Chargement de l'annuaire des membres...
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-white border border-slate-200 text-xs text-slate-500">
            Aucun membre trouvé correspondant à votre recherche.
          </div>
        ) : viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMembers.map((m) => {
              const user = m.user;
              const role = m.mandateRoles?.[0]?.customTitle || m.mandateRoles?.[0]?.roleType || "Membre";
              const isBoard = ["PRESIDENT", "SECRETARY", "TREASURER", "PROTOCOL"].includes(
                m.mandateRoles?.[0]?.roleType || ""
              );

              return (
                <Card
                  key={m.id}
                  onClick={() => setSelectedMember(m)}
                  className="cursor-pointer border-slate-200 hover:border-amber-400 hover:shadow-md transition group"
                >
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-11 w-11 border-2 border-blue-900/40 group-hover:border-amber-400 transition">
                          <AvatarFallback className="bg-blue-900 text-white font-bold text-sm">
                            {user.fullName
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-blue-900 transition">
                            {user.fullName}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">{m.occupation || "Membre"}</p>
                        </div>
                      </div>

                      <Badge variant={isBoard ? "gold" : "outline"} className="text-[10px] shrink-0">
                        {role}
                      </Badge>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        <span className="truncate">{user.email}</span>
                      </div>
                      {user.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          <span>{user.phone}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-100/60">
                      <span>Matricule : {m.badgeNumber || "LC-75001"}</span>
                      <span className="font-semibold text-blue-900 group-hover:underline">
                        Fiche complète →
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          /* Table View */
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                <tr>
                  <th className="p-3.5">Membre</th>
                  <th className="p-3.5">Fonction Mandat</th>
                  <th className="p-3.5">Email</th>
                  <th className="p-3.5">Téléphone</th>
                  <th className="p-3.5">Profession</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMembers.map((m) => {
                  const role = m.mandateRoles?.[0]?.customTitle || m.mandateRoles?.[0]?.roleType || "Membre";
                  const isBoard = ["PRESIDENT", "SECRETARY", "TREASURER", "PROTOCOL"].includes(
                    m.mandateRoles?.[0]?.roleType || ""
                  );

                  return (
                    <tr
                      key={m.id}
                      onClick={() => setSelectedMember(m)}
                      className="hover:bg-slate-50/80 cursor-pointer transition"
                    >
                      <td className="p-3.5 font-bold text-slate-900 flex items-center gap-2.5">
                        <Avatar className="h-7 w-7">
                          <AvatarFallback className="bg-blue-900 text-white text-[10px]">
                            {m.user.fullName
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span>{m.user.fullName}</span>
                      </td>
                      <td className="p-3.5">
                        <Badge variant={isBoard ? "gold" : "outline"} className="text-[10px]">
                          {role}
                        </Badge>
                      </td>
                      <td className="p-3.5 text-slate-600">{m.user.email}</td>
                      <td className="p-3.5 text-slate-600">{m.user.phone || "-"}</td>
                      <td className="p-3.5 text-slate-500">{m.occupation || "-"}</td>
                      <td className="p-3.5 text-right font-medium text-blue-900">
                        Voir fiche
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <MemberModal
        isOpen={isInductOpen}
        onClose={() => setIsInductOpen(false)}
        onSuccess={fetchMembers}
      />

      <MemberImportDialog
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onSuccess={fetchMembers}
      />

      <MemberDetailDialog
        member={selectedMember}
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </AppShell>
  );
}
