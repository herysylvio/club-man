import { prisma } from "@/lib/prisma";
import { ClubType, CLUB_TEMPLATES } from "@/types";

export async function getClubs() {
  return await prisma.club.findMany({
    include: {
      mandates: {
        where: { isCurrent: true },
        take: 1,
      },
      memberships: {
        where: { status: "ACTIVE" },
      },
      fundAccounts: true,
    },
    orderBy: { name: "asc" },
  });
}

export async function getClubBySlug(slug: string) {
  return await prisma.club.findUnique({
    where: { slug },
    include: {
      mandates: {
        orderBy: { startDate: "desc" },
      },
      fundAccounts: {
        include: {
          transactions: {
            orderBy: { date: "desc" },
            take: 10,
          },
        },
      },
      memberships: {
        include: {
          user: true,
          mandateRoles: {
            include: { mandate: true },
          },
        },
      },
      meetings: {
        orderBy: { scheduledAt: "desc" },
        take: 5,
        include: {
          attendances: true,
          minutes: true,
        },
      },
      duesPlans: {
        include: {
          memberDues: true,
        },
      },
      campaigns: {
        orderBy: { startDate: "desc" },
      },
    },
  });
}

export async function createClubWithOnboarding(input: {
  name: string;
  type: ClubType;
  district?: string;
  city?: string;
  currency?: string;
  mandateLabel: string; // e.g. "2025-2026"
  startDate: Date;
  endDate: Date;
  presidentName: string;
  presidentEmail: string;
  secretaryName?: string;
  secretaryEmail?: string;
  treasurerName?: string;
  treasurerEmail?: string;
  initialOeuvreBalance?: number;
  initialAdminBalance?: number;
}) {
  const template = CLUB_TEMPLATES[input.type] || CLUB_TEMPLATES.LIONS;
  const slug = input.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  return await prisma.$transaction(async (tx) => {
    // 1. Créer le Club
    const club = await tx.club.create({
      data: {
        name: input.name,
        slug: `${slug}-${Math.floor(1000 + Math.random() * 9000)}`,
        type: input.type,
        motto: template.defaultMotto,
        district: input.district,
        city: input.city,
        currency: input.currency || "EUR",
      },
    });

    // 2. Créer le 1er Mandat
    const mandate = await tx.mandate.create({
      data: {
        clubId: club.id,
        label: input.mandateLabel,
        startDate: input.startDate,
        endDate: input.endDate,
        isCurrent: true,
        status: "ACTIVE",
      },
    });

    // 3. Créer les 2 Caisses distinctes obligatoires
    const caisseOeuvre = await tx.fundAccount.create({
      data: {
        clubId: club.id,
        type: "OEUVRE",
        name: template.defaultCaisseOeuvreName,
        description: "Fonds réservés exclusivement aux actions caritatives et dons",
        initialBalance: input.initialOeuvreBalance || 0,
        currentBalance: input.initialOeuvreBalance || 0,
      },
    });

    const caisseAdmin = await tx.fundAccount.create({
      data: {
        clubId: club.id,
        type: "ADMINISTRATIVE",
        name: template.defaultCaisseAdminName,
        description: "Gestion du fonctionnement, cotisations des membres et frais de club",
        initialBalance: input.initialAdminBalance || 0,
        currentBalance: input.initialAdminBalance || 0,
      },
    });

    // 4. Créer le Président
    let presUser = await tx.user.findUnique({ where: { email: input.presidentEmail } });
    if (!presUser) {
      presUser = await tx.user.create({
        data: {
          email: input.presidentEmail,
          fullName: input.presidentName,
        },
      });
    }

    const presMembership = await tx.clubMembership.create({
      data: {
        userId: presUser.id,
        clubId: club.id,
        status: "ACTIVE",
      },
    });

    await tx.mandateRole.create({
      data: {
        membershipId: presMembership.id,
        mandateId: mandate.id,
        roleType: "PRESIDENT",
        customTitle: template.roleLabels.PRESIDENT,
      },
    });

    // 5. Optionnel : Secrétaire
    if (input.secretaryEmail && input.secretaryName) {
      let secUser = await tx.user.findUnique({ where: { email: input.secretaryEmail } });
      if (!secUser) {
        secUser = await tx.user.create({
          data: {
            email: input.secretaryEmail,
            fullName: input.secretaryName,
          },
        });
      }
      const secMembership = await tx.clubMembership.create({
        data: {
          userId: secUser.id,
          clubId: club.id,
          status: "ACTIVE",
        },
      });
      await tx.mandateRole.create({
        data: {
          membershipId: secMembership.id,
          mandateId: mandate.id,
          roleType: "SECRETARY",
          customTitle: template.roleLabels.SECRETARY,
        },
      });
    }

    // 6. Optionnel : Trésorier
    if (input.treasurerEmail && input.treasurerName) {
      let tresUser = await tx.user.findUnique({ where: { email: input.treasurerEmail } });
      if (!tresUser) {
        tresUser = await tx.user.create({
          data: {
            email: input.treasurerEmail,
            fullName: input.treasurerName,
          },
        });
      }
      const tresMembership = await tx.clubMembership.create({
        data: {
          userId: tresUser.id,
          clubId: club.id,
          status: "ACTIVE",
        },
      });
      await tx.mandateRole.create({
        data: {
          membershipId: tresMembership.id,
          mandateId: mandate.id,
          roleType: "TREASURER",
          customTitle: template.roleLabels.TREASURER,
        },
      });
    }

    return { club, mandate, caisseOeuvre, caisseAdmin };
  });
}
