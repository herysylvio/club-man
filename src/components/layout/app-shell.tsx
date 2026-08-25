"use client";

import { ReactNode, useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

interface AppShellProps {
  children: ReactNode;
  clubName?: string;
  clubType?: "LIONS" | "ROTARY" | "KIWANIS" | "CUSTOM";
  mandateLabel?: string;
  oeuvreBalance?: number;
  adminBalance?: number;
  userName?: string;
  userRole?: string;
}

export function AppShell({
  children,
  clubName = "Lions Club Paris Doyen",
  clubType = "LIONS",
  mandateLabel = "2025-2026",
  oeuvreBalance = 9850000,
  adminBalance = 3950000,
  userName = "Jean-Pierre Delamare",
  userRole = "Président de Club",
}: AppShellProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900">
      <Sidebar
        currentClubName={clubName}
        clubType={clubType}
        currentMandateLabel={mandateLabel}
        oeuvreBalance={oeuvreBalance}
        adminBalance={adminBalance}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <Header
          currentClubName={clubName}
          currentMandateLabel={mandateLabel}
          userName={userName}
          userRole={userRole}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
