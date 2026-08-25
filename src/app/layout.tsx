import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClubManager - Plateforme SaaS Multi-Clubs de Service",
  description: "Solution complète de gestion pour clubs de service : Lions, Rotary, Kiwanis. Mandats annuels, séparation stricte des caisses, PV et réunions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full font-sans antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
