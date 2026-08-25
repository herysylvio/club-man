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
        memberships: {
          include: {
            user: true,
            mandateRoles: {
              include: { mandate: true },
            },
            attendances: true,
            memberDues: {
              include: { duesPlan: true },
            },
          },
        },
      },
    });

    if (!club) {
      return NextResponse.json({ error: "Club non trouvé" }, { status: 404 });
    }

    return NextResponse.json({
      members: club.memberships,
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
      fullName,
      email,
      phone,
      occupation,
      badgeNumber,
      sponsorName,
      roleType = "MEMBER",
      customTitle,
    } = body;

    if (!fullName || !email) {
      return NextResponse.json(
        { error: "Nom complet et email obligatoires." },
        { status: 400 }
      );
    }

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: { mandates: { where: { isCurrent: true } } },
    });

    if (!club) {
      return NextResponse.json({ error: "Club non trouvé." }, { status: 404 });
    }

    const currentMandate = club.mandates[0];

    const result = await prisma.$transaction(async (tx) => {
      // 1. Créer ou récupérer l'utilisateur
      let user = await tx.user.findUnique({ where: { email } });
      if (!user) {
        user = await tx.user.create({
          data: {
            fullName,
            email,
            phone,
          },
        });
      }

      // 2. Créer l'adhésion au club
      let membership = await tx.clubMembership.findUnique({
        where: { userId_clubId: { userId: user.id, clubId: club.id } },
      });

      if (!membership) {
        membership = await tx.clubMembership.create({
          data: {
            userId: user.id,
            clubId: club.id,
            occupation,
            badgeNumber,
            sponsorName,
            status: "ACTIVE",
            joinedAt: new Date(),
          },
        });
      }

      // 3. Affecter le rôle dans le mandat en cours
      if (currentMandate) {
        await tx.mandateRole.upsert({
          where: {
            membershipId_mandateId_roleType: {
              membershipId: membership.id,
              mandateId: currentMandate.id,
              roleType,
            },
          },
          update: { customTitle },
          create: {
            membershipId: membership.id,
            mandateId: currentMandate.id,
            roleType,
            customTitle,
          },
        });
      }

      return membership;
    });

    return NextResponse.json({ success: true, membership: result });
  } catch (error: any) {
    console.error("Erreur ajout membre:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
