"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ComposeModal } from "@/components/communications/compose-modal";
import {
  Mail,
  Send,
  Plus,
  Users,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  Inbox,
  Filter,
  Search,
} from "lucide-react";
import { formatDateTime } from "@/lib/utils";

export default function CommunicationsPage() {
  const [communications, setCommunications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [selectedComm, setSelectedComm] = useState<any | null>(null);
  const [search, setSearch] = useState("");

  const fetchCommunications = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/communications");
      const data = await res.json();
      if (data.communications) {
        setCommunications(data.communications);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunications();
  }, []);

  const filtered = communications.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel="2025-2026">
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Mail className="h-6 w-6 text-blue-900" />
              Centre de Communication & Newsletters
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Diffusion de convocations, lettres du président et annonces officielles du mandat.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="gold"
              size="sm"
              onClick={() => setIsComposeOpen(true)}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              Rédiger un Message
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-900">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{communications.length}</div>
                <div className="text-xs text-slate-500">Messages diffusés ce mandat</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                <Eye className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-700">92%</div>
                <div className="text-xs text-slate-500">Taux moyen d'ouverture</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">15</div>
                <div className="text-xs text-slate-500">Membres abonnés aux alertes</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Message List */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="p-3 border-b border-slate-100 flex items-center justify-between">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher une annonce..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-8 pl-8 pr-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-blue-900"
              />
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Journal des diffusions officielles
            </span>
          </div>

          {loading ? (
            <div className="p-10 text-center text-xs text-slate-500">
              Chargement des messages...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500">
              Aucune communication trouvée.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filtered.map((comm) => (
                <div
                  key={comm.id}
                  onClick={() => setSelectedComm(comm)}
                  className="p-4 hover:bg-slate-50 cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600 shrink-0 mt-0.5">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{comm.title}</span>
                        <Badge
                          variant={
                            comm.type === "CONVOCATION"
                              ? "lions"
                              : comm.type === "REMINDER"
                              ? "warning"
                              : "secondary"
                          }
                          className="text-[10px]"
                        >
                          {comm.type === "CONVOCATION"
                            ? "Convocation"
                            : comm.type === "REMINDER"
                            ? "Relance"
                            : "Newsletter"}
                        </Badge>
                      </div>
                      <div className="text-slate-600 mt-1 font-medium">{comm.subject}</div>
                      <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-3">
                        <span>Émetteur : {comm.senderName}</span>
                        <span>•</span>
                        <span>Diffusé le {formatDateTime(comm.sentAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:self-center">
                    <div className="text-right">
                      <div className="font-bold text-emerald-700">{comm.openRate} ouvertures</div>
                      <div className="text-[11px] text-slate-400">{comm.recipientsCount} destinataires</div>
                    </div>
                    <Button size="sm" variant="outline" className="text-xs h-7">
                      Consulter →
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onSuccess={fetchCommunications}
      />

      {/* Message Reader Dialog */}
      {selectedComm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <Badge variant="lions" className="text-xs">
                {selectedComm.type}
              </Badge>
              <Button size="sm" variant="ghost" onClick={() => setSelectedComm(null)} className="h-7 text-xs">
                Fermer
              </Button>
            </div>

            <div className="mt-4 space-y-3 flex-1 overflow-y-auto pr-1">
              <h2 className="text-lg font-bold text-slate-900">{selectedComm.title}</h2>
              <div className="text-xs text-slate-500">
                <strong>Objet :</strong> {selectedComm.subject}
              </div>
              <div className="text-xs text-slate-500">
                <strong>Émetteur :</strong> {selectedComm.senderName} • <strong>Date :</strong> {formatDateTime(selectedComm.sentAt)}
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs text-slate-800 whitespace-pre-line leading-relaxed font-sans mt-3">
                {selectedComm.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
