"use client";

import { useState } from "react";
import { Send, X, Mail, Sparkles, FileText, CheckCircle2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ComposeModal({ isOpen, onClose, onSuccess }: ComposeModalProps) {
  const [template, setTemplate] = useState("CONVOCATION");
  const [title, setTitle] = useState("Convocation : Prochaine Réunion Statutaire");
  const [target, setTarget] = useState("ALL_MEMBERS");
  const [subject, setSubject] = useState("Convocation officielle à la réunion statutaire");
  const [content, setContent] = useState(
    `Chers Amis,\n\nVous êtes chaleureusement conviés à notre prochaine réunion statutaire qui se tiendra au lieu habituel.\n\nMerci de bien vouloir confirmer votre présence via l'application pour le calibrage du traiteur.\n\nAmitiés confraternelles,\nLe Bureau du Club`
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTemplateChange = (t: string) => {
    setTemplate(t);
    if (t === "CONVOCATION") {
      setTitle("Convocation : Prochaine Réunion Statutaire");
      setSubject("Convocation officielle à la réunion statutaire");
      setTarget("ALL_MEMBERS");
      setContent(
        `Chers Amis,\n\nVous êtes chaleureusement conviés à notre prochaine réunion statutaire qui se tiendra au salon habituel.\n\nOrdre du jour :\n1. Ouverture de séance\n2. Point d'étape des actions Caisse Œuvre\n3. Dîner et échanges\n\nMerci de confirmer votre présence sur la plateforme pour le traiteur.\n\nBien amicalement,\nLe Secrétaire`
      );
    } else if (t === "PRESIDENT_LETTER") {
      setTitle("La Lettre du Président - Mars 2026");
      setSubject("Le mot du Président - Actualités et projets du club");
      setTarget("ALL_MEMBERS");
      setContent(
        `Chers amis,\n\nEn ce mois de mars, notre club poursuit avec dynamisme ses engagements solidaires. Grâce à votre mobilisation, notre dernière action caritative a été un franc succès.\n\nContinuons ensemble à porter haut nos valeurs de service et de convivialité.\n\nFidèlement,\nJean-Pierre Delamare, Président`
      );
    } else if (t === "DUES_REMINDER") {
      setTitle("Rappel : Règlement de Cotisation Annuelle");
      setSubject("Rappel amical pour le règlement de votre cotisation");
      setTarget("OVERDUE_ONLY");
      setContent(
        `Cher ami,\n\nNous vous rappelons amicalement que la date limite de règlement de votre cotisation de club approche.\n\nVous pouvez effectuer le virement directement sur le compte de la Caisse Administrative.\n\nBien confraternellement,\nMarc de Montmirail, Trésorier`
      );
    } else if (t === "CHARITY_FLASH") {
      setTitle("Flash Info : Succès de l'Opération Chiens Guides d'Aveugles");
      setSubject("Bilan et remerciements - Action Caisse Œuvre");
      setTarget("ALL_MEMBERS");
      setContent(
        `Chers membres et partenaires,\n\nNous avons l'immense joie de vous annoncer que nous avons franchi la barre des 7 850 € collectés pour le financement de notre jeune chien guide !\n\nUn immense merci à tous les donateurs et bénévoles.\n\nLa Commission des Œuvres Sociales`
      );
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/communications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          type: template,
          target,
          subject,
          content,
          senderName: "Bureau Lions Paris Doyen",
        }),
      });

      if (!res.ok) throw new Error("Erreur lors de l'envoi de la communication.");

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-900">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Rédiger & Diffuser une Communication
              </h2>
              <p className="text-xs text-slate-500">
                Envoi d'emails, convocations et lettres d'information aux membres
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {error && (
          <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 shrink-0">
            {error}
          </div>
        )}

        <form onSubmit={handleSend} className="mt-4 space-y-4 flex-1 overflow-y-auto pr-1">
          {/* Template Selector Pills */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Modèles Préformatés
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "CONVOCATION", label: "Convocation Réunion" },
                { id: "PRESIDENT_LETTER", label: "Lettre Président" },
                { id: "DUES_REMINDER", label: "Rappel Cotisation" },
                { id: "CHARITY_FLASH", label: "Flash Caritatif" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTemplateChange(t.id)}
                  className={`p-2 rounded-lg border text-[11px] font-semibold text-center transition ${
                    template === t.id
                      ? "border-blue-900 bg-blue-50 text-blue-950 font-bold ring-1 ring-blue-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Titre interne de l'annonce *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Ciblage des destinataires</label>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
              >
                <option value="ALL_MEMBERS">Tous les membres du club (15 membres)</option>
                <option value="BOARD_ONLY">Bureau du mandat uniquement (5 officiers)</option>
                <option value="OVERDUE_ONLY">Membres en retard de cotisation (3 membres)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Objet de l'Email *</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs focus:border-blue-900 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Corps du Message *</label>
            <textarea
              rows={6}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-3 text-xs focus:border-blue-900 focus:outline-none font-sans"
            />
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-slate-100 shrink-0">
            <span className="text-[11px] text-slate-400">
              Notification automatique par Email & Notification Web
            </span>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onClose} className="text-xs">
                Annuler
              </Button>
              <Button type="submit" variant="gold" size="sm" disabled={loading} className="text-xs gap-1.5 font-bold">
                {loading ? "Diffusion..." : "Diffuser le Message"}
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
