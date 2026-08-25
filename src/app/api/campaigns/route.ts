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
        campaigns: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!club) {
      return NextResponse.json({ error: "Club non trouvé" }, { status: 404 });
    }

    return NextResponse.json({ campaigns: club.campaigns });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      clubSlug = "lions-paris-doyen",
      title,
      description,
      targetAmount,
      raisedAmount = 0,
      startDate = new Date().toISOString(),
      endDate,
      partnerNames = "Partenaires Locaux",
    } = body;

    if (!title || !targetAmount) {
      return NextResponse.json(
        { error: "Le titre et l'objectif financier sont obligatoires." },
        { status: 400 }
      );
    }

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: {
        mandates: { where: { isCurrent: true } },
      },
    });

    if (!club) {
      return NextResponse.json({ error: "Club introuvable." }, { status: 404 });
    }

    const currentMandate =
      club.mandates[0] ||
      (await prisma.mandate.findFirst({
        where: { clubId: club.id },
      }));

    if (!currentMandate) {
      return NextResponse.json(
        { error: "Aucun mandat actif trouvé." },
        { status: 400 }
      );
    }

    const campaign = await prisma.campaign.create({
      data: {
        clubId: club.id,
        mandateId: currentMandate.id,
        title,
        description,
        targetAmount: parseFloat(targetAmount),
        raisedAmount: parseFloat(raisedAmount),
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        partnerNames,
        status: "ACTIVE",
      },
    });

    return NextResponse.json({ success: true, campaign });
  } catch (error: any) {
    console.error("Erreur création campagne:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
