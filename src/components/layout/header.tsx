"use client";

import { useState } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  Building2,
  CalendarDays,
  Menu,
  Sparkles,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  currentClubName?: string;
  currentMandateLabel?: string;
  userName?: string;
  userRole?: string;
  onOpenMobileSidebar?: () => void;
}

export function Header({
  currentClubName = "Lions Club Paris Doyen",
  currentMandateLabel = "2025-2026",
  userName = "Jean-Pierre Delamare",
  userRole = "Président de Club",
  onOpenMobileSidebar,
}: HeaderProps) {
  const [showClubDropdown, setShowClubDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/90 px-4 sm:px-6 backdrop-blur-md">
      {/* Left: Hamburger (Mobile) + Context Selectors */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile Menu Trigger */}
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          aria-label="Ouvrir le menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Club Switcher Button */}
        <div className="relative">
          <button
            onClick={() => setShowClubDropdown(!showClubDropdown)}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            <Building2 className="h-3.5 w-3.5 text-blue-900 shrink-0" />
            <span className="max-w-[120px] sm:max-w-[160px] truncate">{currentClubName}</span>
            <ChevronDown className="h-3 w-3 text-slate-400 shrink-0" />
          </button>

          {showClubDropdown && (
            <div className="absolute left-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Vos Clubs Rattachés
              </div>
              <button
                onClick={() => setShowClubDropdown(false)}
                className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-900 bg-blue-50/60 text-blue-900"
              >
                <div className="flex items-center gap-2">
                  <span>🦁</span>
                  <span className="font-semibold">Lions Paris Doyen</span>
                </div>
                <Badge variant="lions" className="text-[9px] h-4">Actif</Badge>
              </button>
              <button
                onClick={() => setShowClubDropdown(false)}
                className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-100 mt-1"
              >
                <div className="flex items-center gap-2">
                  <span>⚙️</span>
                  <span>Rotary Lyon Confluence</span>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Mandate Pill */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-amber-200/80 bg-amber-50/60 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-amber-900">
          <CalendarDays className="h-3.5 w-3.5 text-amber-700" />
          <span>Mandat {currentMandateLabel}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </div>
      </div>

      {/* Center: Quick Search */}
      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un membre, PV, réunion, action..."
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-9 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-900"
          />
        </div>
      </div>

      {/* Right: Actions, AI Badge & User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* IA Assistant Quick Badge */}
        <div className="hidden lg:flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-50 to-amber-50 border border-amber-200/60 px-2.5 py-1 text-[11px] font-medium text-slate-700">
          <Sparkles className="h-3 w-3 text-amber-500" />
          <span>Assistant IA Actif</span>
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
          </span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
          <Avatar className="h-8 w-8 border-2 border-blue-900">
            <AvatarFallback className="bg-blue-900 text-white font-bold text-xs">
              {userName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-semibold text-slate-900 leading-tight">
              {userName}
            </span>
            <span className="text-[10px] font-medium text-amber-700 leading-tight">
              {userRole}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
