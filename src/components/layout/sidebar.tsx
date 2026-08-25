"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Wallet,
  HeartHandshake,
  FolderOpen,
  Mail,
  Settings,
  PlusCircle,
  Coins,
  BookOpen,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SidebarProps {
  currentClubName?: string;
  clubType?: "LIONS" | "ROTARY" | "KIWANIS" | "CUSTOM";
  currentMandateLabel?: string;
  oeuvreBalance?: number;
  adminBalance?: number;
  currency?: string;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({
  currentClubName = "Lions Club Paris Doyen",
  clubType = "LIONS",
  currentMandateLabel = "2025-2026",
  oeuvreBalance = 9850000,
  adminBalance = 3950000,
  currency = "Ar",
  isOpenMobile = false,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();

  const navigation = [
    { name: "Tableau de Bord", href: "/dashboard", icon: LayoutDashboard },
    { name: "Membres & Bureau", href: "/members", icon: Users },
    { name: "Réunions & PV IA", href: "/meetings", icon: Calendar },
    { name: "Trésorerie Bi-Caisse", href: "/treasury", icon: Wallet, highlight: true },
    { name: "Actions & Levées de fonds", href: "/campaigns", icon: HeartHandshake },
    { name: "Communications", href: "/communications", icon: Mail },
    { name: "Espace Documentaire", href: "/documents", icon: FolderOpen },
    { name: "Gestion de Mandat", href: "/mandate", icon: Settings },
    { name: "Guide & Règles Club", href: "/guide", icon: BookOpen },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden animate-in fade-in"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white shadow-lg lg:shadow-none transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpenMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-900 text-amber-400 font-bold shadow-sm shrink-0">
              {clubType === "LIONS" && "🦁"}
              {clubType === "ROTARY" && "⚙️"}
              {clubType === "KIWANIS" && "🌐"}
              {clubType === "CUSTOM" && "🤝"}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm font-bold text-slate-900 leading-tight">
                {currentClubName}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Badge
                  variant={
                    clubType === "LIONS"
                      ? "lions"
                      : clubType === "ROTARY"
                      ? "rotary"
                      : "default"
                  }
                  className="text-[10px] px-1.5 py-0 h-4"
                >
                  {clubType}
                </Badge>
                <span className="text-[11px] font-medium text-slate-500">
                  {currentMandateLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile close button */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Menu Principal
          </div>
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onCloseMobile}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors",
                    isActive ? "text-amber-400" : "text-slate-400 group-hover:text-slate-600"
                  )}
                />
                <span className="truncate">{item.name}</span>
                {item.highlight && !isActive && (
                  <span className="ml-auto flex h-2 w-2 rounded-full bg-emerald-500" />
                )}
              </Link>
            );
          })}

          <div className="pt-4 px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Administration
          </div>
          <Link
            href="/onboarding"
            onClick={onCloseMobile}
            className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition-colors"
          >
            <PlusCircle className="h-4 w-4 text-slate-400 group-hover:text-slate-600" />
            <span>Créer un Club</span>
          </Link>
        </div>

        {/* Bi-Caisse Floating Snapshot in Footer */}
        <div className="border-t border-slate-100 p-4 bg-slate-50/70">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
            <span>Soldes des Caisses</span>
            <Coins className="h-3.5 w-3.5 text-slate-400" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-md bg-emerald-50/80 border border-emerald-200/60 px-2.5 py-1.5 text-xs">
              <span className="text-emerald-800 font-medium flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Œuvre
              </span>
              <span className="font-bold text-emerald-950">
                {oeuvreBalance.toLocaleString("fr-FR")} {currency}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-md bg-blue-50/80 border border-blue-200/60 px-2.5 py-1.5 text-xs">
              <span className="text-blue-800 font-medium flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Admin
              </span>
              <span className="font-bold text-blue-950">
                {adminBalance.toLocaleString("fr-FR")} {currency}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
