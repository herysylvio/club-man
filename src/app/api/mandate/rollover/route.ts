import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rolloverToNewMandate } from "@/lib/services/mandate-service";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      clubSlug = "lions-paris-doyen",
      newLabel = "2026-2027",
      startDate = "2026-07-01",
      endDate = "2027-06-30",
      motto = "Agir avec le cœur pour illuminer l'avenir",
      newBoard = [],
    } = body;

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: {
        mandates: { where: { isCurrent: true } },
        memberships: { include: { user: true } },
      },
    });

    if (!club) {
      return NextResponse.json({ error: "Club introuvable." }, { status: 404 });
    }

    // Si aucun bureau n'est passé manuellement, utiliser les membres par défaut
    let boardToAssign = newBoard;
    if (boardToAssign.length === 0 && club.memberships.length > 0) {
      boardToAssign = [
        {
          membershipId: club.memberships[1]?.id || club.memberships[0].id,
          roleType: "PRESIDENT",
          customTitle: "Président de Club (Élu)",
        },
        {
          membershipId: club.memberships[2]?.id || club.memberships[0].id,
          roleType: "SECRETARY",
          customTitle: "Secrétaire Général",
        },
        {
          membershipId: club.memberships[0]?.id,
          roleType: "PAST_PRESIDENT",
          customTitle: "Past-Président Immédiat",
        },
        {
          membershipId: club.memberships[3]?.id || club.memberships[0].id,
          roleType: "TREASURER",
          customTitle: "Trésorier",
        },
      ];
    }

    const newMandate = await rolloverToNewMandate({
      clubId: club.id,
      newLabel,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      motto,
      newBoard: boardToAssign,
    });

    return NextResponse.json({ success: true, mandate: newMandate });
  } catch (error: any) {
    console.error("Erreur passation de mandat:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
