import { prisma } from "@/lib/prisma";

export async function getCurrentMandate(clubId: string) {
  return await prisma.mandate.findFirst({
    where: {
      clubId,
      isCurrent: true,
    },
    include: {
      mandateRoles: {
        include: {
          membership: {
            include: {
              user: true,
            },
          },
        },
      },
      duesPlans: true,
      meetings: {
        where: {
          scheduledAt: { gte: new Date() },
        },
        orderBy: { scheduledAt: "asc" },
        take: 3,
      },
    },
  });
}

export async function rolloverToNewMandate(input: {
  clubId: string;
  newLabel: string; // e.g. "2026-2027"
  startDate: Date;
  endDate: Date;
  motto?: string;
  newBoard: {
    membershipId: string;
    roleType: any;
    customTitle?: string;
  }[];
}) {
  return await prisma.$transaction(async (tx) => {
    // 1. Archiver le mandat actuel
    await tx.mandate.updateMany({
      where: { clubId: input.clubId, isCurrent: true },
      data: { isCurrent: false, status: "ARCHIVED" },
    });

    // 2. Créer le nouveau mandat
    const newMandate = await tx.mandate.create({
      data: {
        clubId: input.clubId,
        label: input.newLabel,
        startDate: input.startDate,
        endDate: input.endDate,
        motto: input.motto,
        isCurrent: true,
        status: "ACTIVE",
      },
    });

    // 3. Affecter les rôles du nouveau bureau
    for (const memberRole of input.newBoard) {
      await tx.mandateRole.create({
        data: {
          membershipId: memberRole.membershipId,
          mandateId: newMandate.id,
          roleType: memberRole.roleType,
          customTitle: memberRole.customTitle,
        },
      });
    }

    return newMandate;
  });
}
