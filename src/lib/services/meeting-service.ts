import { prisma } from "@/lib/prisma";
import { MeetingType, MeetingStatus, AttendanceStatus } from "@/types";

export async function getMeetingsByClub(clubId: string, mandateId?: string) {
  return await prisma.meeting.findMany({
    where: {
      clubId,
      mandateId: mandateId ? mandateId : undefined,
    },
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
    orderBy: { scheduledAt: "asc" },
  });
}

export async function getNextMeeting(clubId: string) {
  return await prisma.meeting.findFirst({
    where: {
      clubId,
      scheduledAt: { gte: new Date(Date.now() - 3600 * 1000 * 4) }, // jusqu'à 4h après le début
      status: { not: "CANCELLED" },
    },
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
    orderBy: { scheduledAt: "asc" },
  });
}

export async function recordAttendance(input: {
  meetingId: string;
  membershipId?: string;
  guestName?: string;
  status: AttendanceStatus;
  note?: string;
}) {
  return await prisma.attendance.upsert({
    where: input.membershipId
      ? {
          // unique constraint on meetingId + membershipId if we define one, else find first
          id: "temp",
        }
      : { id: "temp" },
    update: {
      status: input.status,
      note: input.note,
      checkedInAt: new Date(),
    },
    create: {
      meetingId: input.meetingId,
      membershipId: input.membershipId,
      guestName: input.guestName,
      status: input.status,
      note: input.note,
      checkedInAt: new Date(),
    },
  });
}

export async function generateMeetingMinutesPreview(input: {
  meetingId: string;
  presidentName: string;
  secretaryName: string;
  keyPoints: string[];
  votes: string[];
}) {
  const meeting = await prisma.meeting.findUnique({
    where: { id: input.meetingId },
    include: {
      attendances: {
        include: { membership: { include: { user: true } } },
      },
    },
  });

  if (!meeting) throw new Error("Réunion non trouvée");

  const presentCount = meeting.attendances.filter((a) => a.status === "PRESENT").length;
  const totalCount = meeting.attendances.length;

  const contentMd = `# Procès-Verbal de Réunion - ${meeting.title}
**Date & Heure :** ${meeting.scheduledAt.toLocaleDateString("fr-FR")} à ${meeting.scheduledAt.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}  
**Lieu :** ${meeting.location || "Non spécifié"}  
**Présidence :** ${input.presidentName}  
**Secrétariat de séance :** ${input.secretaryName}  
**Quorum :** ${presentCount} membres présents sur ${totalCount} inscrits.

---

### 1. Ordre du Jour
${meeting.agenda || "Discussion générale et points statutaires."}

### 2. Synthèse des Échanges & Délibérations
${input.keyPoints.map((pt, i) => `${i + 1}. ${pt}`).join("\n")}

### 3. Décisions & Votes
${input.votes.map((v, i) => `- **Résolution #${i + 1}** : ${v} (Adopté à l'unanimité)`).join("\n")}

---
*Généré automatiquement par l'assistant IA ClubManager - En attente d'approbation formelle.*`;

  return await prisma.meetingMinutes.upsert({
    where: { meetingId: input.meetingId },
    update: {
      contentMd,
      title: `PV : ${meeting.title}`,
      aiGenerated: true,
      status: "DRAFT",
    },
    create: {
      meetingId: input.meetingId,
      title: `PV : ${meeting.title}`,
      contentMd,
      aiGenerated: true,
      status: "DRAFT",
    },
  });
}
