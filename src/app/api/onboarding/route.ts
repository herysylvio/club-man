import { NextResponse } from "next/server";
import { createClubWithOnboarding } from "@/lib/services/club-service";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      type,
      district,
      city,
      mandateLabel,
      startDate,
      endDate,
      presidentName,
      presidentEmail,
      secretaryName,
      secretaryEmail,
      treasurerName,
      treasurerEmail,
      initialOeuvreBalance,
      initialAdminBalance,
    } = body;

    if (!name || !type || !presidentName || !presidentEmail) {
      return NextResponse.json(
        { error: "Veuillez renseigner tous les champs obligatoires." },
        { status: 400 }
      );
    }

    const result = await createClubWithOnboarding({
      name,
      type,
      district,
      city,
      mandateLabel: mandateLabel || "2025-2026",
      startDate: startDate ? new Date(startDate) : new Date("2025-07-01"),
      endDate: endDate ? new Date(endDate) : new Date("2026-06-30"),
      presidentName,
      presidentEmail,
      secretaryName,
      secretaryEmail,
      treasurerName,
      treasurerEmail,
      initialOeuvreBalance: parseFloat(initialOeuvreBalance) || 0,
      initialAdminBalance: parseFloat(initialAdminBalance) || 0,
    });

    return NextResponse.json({ success: true, club: result.club });
  } catch (error: any) {
    console.error("Erreur création club onboarding:", error);
    return NextResponse.json(
      { error: error.message || "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
