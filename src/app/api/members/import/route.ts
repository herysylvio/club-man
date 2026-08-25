import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { clubSlug = "lions-paris-doyen", members } = body;

    if (!Array.isArray(members) || members.length === 0) {
      return NextResponse.json(
        { error: "Aucun membre valide trouvé dans l'import." },
        { status: 400 }
      );
    }

    const club = await prisma.club.findUnique({
      where: { slug: clubSlug },
      include: { mandates: { where: { isCurrent: true } } },
    });

    if (!club) {
      return NextResponse.json({ error: "Club introuvable." }, { status: 404 });
    }

    const currentMandate = club.mandates[0];
    let insertedCount = 0;

    for (const m of members) {
      if (!m.fullName || !m.email) continue;

      let user = await prisma.user.findUnique({ where: { email: m.email } });
      if (!user) {
        user = await prisma.user.create({
          data: {
            fullName: m.fullName,
            email: m.email,
            phone: m.phone || null,
          },
        });
      }

      let membership = await prisma.clubMembership.findUnique({
        where: { userId_clubId: { userId: user.id, clubId: club.id } },
      });

      if (!membership) {
        membership = await prisma.clubMembership.create({
          data: {
            userId: user.id,
            clubId: club.id,
            occupation: m.occupation || null,
            badgeNumber: m.badgeNumber || null,
            sponsorName: m.sponsorName || null,
            status: "ACTIVE",
          },
        });

        if (currentMandate) {
          await prisma.mandateRole.create({
            data: {
              membershipId: membership.id,
              mandateId: currentMandate.id,
              roleType: m.roleType || "MEMBER",
              customTitle: m.customTitle || "Membre Actif",
            },
          });
        }
        insertedCount++;
      }
    }

    return NextResponse.json({ success: true, count: insertedCount });
  } catch (error: any) {
    console.error("Erreur import CSV membres:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
