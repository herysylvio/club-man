"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DocumentUploadModal } from "@/components/documents/document-upload-modal";
import {
  FolderOpen,
  FileText,
  Lock,
  Globe,
  Users,
  Plus,
  Download,
  ExternalLink,
  Search,
  Folder,
  ShieldAlert,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<any[]>([
    {
      id: "doc-1",
      title: "Statuts Constitutifs & Règlement Intérieur du Club",
      category: "STATUTES",
      visibility: "MEMBERS_ONLY",
      fileUrl: "https://drive.google.com/sample-statuts",
      createdAt: new Date("2024-09-01"),
      fileSize: "1.2 MB",
    },
    {
      id: "doc-2",
      title: "Procès-Verbal Assemblée Générale Ordinaire 2025",
      category: "PV",
      visibility: "MEMBERS_ONLY",
      fileUrl: "https://drive.google.com/sample-pv-ag",
      createdAt: new Date("2025-06-25"),
      fileSize: "480 KB",
    },
    {
      id: "doc-3",
      title: "Budget Prévisionnel & Comptes de Clôture Mandat 2024-2025",
      category: "BUDGET",
      visibility: "BOARD_ONLY",
      fileUrl: "https://drive.google.com/sample-budget",
      createdAt: new Date("2025-07-02"),
      fileSize: "850 KB",
    },
    {
      id: "doc-4",
      title: "Dossier de Presse - Opération Chiens Guides d'Aveugles",
      category: "GENERAL",
      visibility: "PUBLIC",
      fileUrl: "https://drive.google.com/sample-presse",
      createdAt: new Date("2025-11-10"),
      fileSize: "3.4 MB",
    },
    {
      id: "doc-5",
      title: "Justificatif Don BNP Paribas (5 700 € - Caisse Œuvre)",
      category: "RECEIPT",
      visibility: "BOARD_ONLY",
      fileUrl: "https://drive.google.com/sample-receipt",
      createdAt: new Date("2025-12-05"),
      fileSize: "210 KB",
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const fetchDocuments = async () => {
    try {
      const res = await fetch("/api/documents?clubSlug=lions-paris-doyen");
      const data = await res.json();
      if (data.documents && data.documents.length > 0) {
        setDocuments(data.documents);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const filteredDocs = documents.filter((doc) => {
    const matchesCat = selectedCategory === "ALL" || doc.category === selectedCategory;
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const categories = [
    { id: "ALL", label: "Tous les Documents" },
    { id: "STATUTES", label: "Statuts & Règlements" },
    { id: "PV", label: "PV & Émargements" },
    { id: "BUDGET", label: "Budgets & Bilans" },
    { id: "RECEIPT", label: "Justificatifs & Reçus" },
    { id: "GENERAL", label: "Presse & Partenariats" },
  ];

  return (
    <AppShell clubName="Lions Club Paris Doyen" clubType="LIONS" mandateLabel="2025-2026">
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <FolderOpen className="h-6 w-6 text-blue-900" />
              Espace Documentaire & Archives
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Stockage sécurisé des statuts, procès-verbaux, budgets et justificatifs classés par niveau de confidentialité.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="gold"
              size="sm"
              onClick={() => setIsUploadOpen(true)}
              className="text-xs h-9 gap-1.5 font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter un Document
            </Button>
          </div>
        </div>

        {/* Category Folders & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/60"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un fichier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-8 pl-8 pr-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-blue-900"
            />
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.map((doc) => {
            const isBoardOnly = doc.visibility === "BOARD_ONLY";
            const isPublic = doc.visibility === "PUBLIC";

            return (
              <Card key={doc.id} className="border-slate-200 hover:shadow-md transition">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-900 shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <Badge
                      variant={
                        isPublic
                          ? "oeuvre"
                          : isBoardOnly
                          ? "destructive"
                          : "admin"
                      }
                      className="text-[10px] gap-1"
                    >
                      {isPublic && <Globe className="h-3 w-3" />}
                      {isBoardOnly && <Lock className="h-3 w-3" />}
                      {!isPublic && !isBoardOnly && <Users className="h-3 w-3" />}
                      {isPublic
                        ? "Public"
                        : isBoardOnly
                        ? "Bureau Uniquement"
                        : "Membres"}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {doc.title}
                    </h3>
                    <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                      <span>{formatDate(doc.createdAt)}</span>
                      <span>{doc.fileSize || "450 KB"}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-blue-900 hover:underline flex items-center gap-1"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Télécharger
                    </a>
                    <span className="text-[10px] text-slate-400 uppercase font-mono">
                      PDF Document
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <DocumentUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSuccess={fetchDocuments}
      />
    </AppShell>
  );
}
