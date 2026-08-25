import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const clubSlug = searchParams.get("clubSlug") || "lions-paris-doyen";

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: {
        mandates: { where: { isCurrent: true } },
        meetings: {
          orderBy: { scheduledAt: "desc" },
          include: {
            attendances: {
              include: {
                membership: {
                  include: { user: true },
                },
              },
            },
            minutes: true,
          },
        },
      },
    });

    if (!club) {
      return NextResponse.json({ error: "Club non trouvé" }, { status: 404 });
    }

    return NextResponse.json({
      meetings: club.meetings,
      mandate: club.mandates[0],
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      clubSlug = "lions-paris-doyen",
      type = "STATUTORY",
      title,
      description,
      scheduledAt,
      location,
      address,
      mealCost,
      agenda,
    } = body;

    if (!title || !scheduledAt) {
      return NextResponse.json(
        { error: "Titre et date/heure obligatoires." },
        { status: 400 }
      );
    }

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: {
        mandates: { where: { isCurrent: true } },
        memberships: { where: { status: "ACTIVE" } },
      },
    });

    if (!club || !club.mandates[0]) {
      return NextResponse.json({ error: "Club ou mandat actif introuvable." }, { status: 404 });
    }

    const meeting = await prisma.$transaction(async (tx) => {
      const newMeeting = await tx.meeting.create({
        data: {
          clubId: club.id,
          mandateId: club.mandates[0].id,
          type,
          title,
          description,
          scheduledAt: new Date(scheduledAt),
          location,
          address,
          mealCost: parseFloat(mealCost) || 0,
          agenda,
          status: "SCHEDULED",
        },
      });

      // Initialiser la feuille de présence pour tous les membres actifs du club
      for (const m of club.memberships) {
        await tx.attendance.create({
          data: {
            meetingId: newMeeting.id,
            membershipId: m.id,
            status: "PRESENT",
          },
        });
      }

      return newMeeting;
    });

    return NextResponse.json({ success: true, meeting });
  } catch (error: any) {
    console.error("Erreur création réunion:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
