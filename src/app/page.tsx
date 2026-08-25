import Link from "next/link";
import {
  ShieldCheck,
  Calendar,
  Wallet,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Building2,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-amber-400 selection:text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-900 border border-amber-400/40 flex items-center justify-center text-amber-400 text-xl font-bold shadow-md shadow-blue-950">
              🦁
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                ClubManager <Badge variant="gold" className="text-[10px] h-4">SaaS V1</Badge>
              </span>
              <p className="text-[11px] text-slate-400">Pour Lions, Rotary, Kiwanis et assimilés</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="outline" className="bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white text-xs">
                Accéder à l'Espace Club
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button variant="gold" className="text-xs">
                Créer un Club
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Plateforme universelle & modulaire dédiée aux clubs de service</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Pilotez votre Club de Service en toute sérénité.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal">
            Gestion du mandat annuel, séparation stricte des <strong className="text-emerald-400">Caisses Œuvre & Admin</strong>, réunions avec <strong className="text-amber-400">PV automatisés par IA</strong>, et suivi des cotisations sans charge mentale.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" variant="gold" className="w-full sm:w-auto text-sm font-bold gap-2">
                Ouvrir la Démo (Lions Paris Doyen)
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/onboarding" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white text-sm">
                Configurer un Nouveau Club
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 hover:border-slate-700 transition">
            <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Wallet className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Séparation Bi-Caisse Garantie</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Distinction comptable absolue entre la <strong className="text-emerald-400">Caisse Œuvre</strong> (100% caritatif, dons & actions) et la <strong className="text-blue-400">Caisse Administrative</strong> (cotisations & fonctionnement).
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 hover:border-slate-700 transition">
            <div className="h-12 w-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Calendar className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Réunions & PV Assistés par IA</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Planning des réunions statutaires, émargement des présences en temps réel et rédaction automatique des procès-verbaux (PV) prêts à archiver.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 hover:border-slate-700 transition">
            <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Passation de Mandat en 1 Clic</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Clôturez le mandat annuel proprement. Les historiques financiers et documentaires sont archivés, le nouveau bureau démarre sur un socle neuf sans perte de mémoire.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
