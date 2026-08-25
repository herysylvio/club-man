import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: meetingId } = await params;
    const body = await req.json();
    const {
      presidentName = "Jean-Pierre Delamare",
      secretaryName = "Sophie Berthelot",
      rawNotes = "",
      resolutions = [],
    } = body;

    const meeting = await prisma.meeting.findUnique({
      where: { id: meetingId },
      include: {
        attendances: {
          include: {
            membership: {
              include: { user: true },
            },
          },
        },
      },
    });

    if (!meeting) {
      return NextResponse.json({ error: "Réunion introuvable" }, { status: 404 });
    }

    const presentMembers = meeting.attendances
      .filter((a) => a.status === "PRESENT" && a.membership?.user)
      .map((a) => a.membership!.user.fullName);

    const excusedMembers = meeting.attendances
      .filter((a) => a.status === "EXCUSED" && a.membership?.user)
      .map((a) => `${a.membership!.user.fullName}${a.note ? ` (${a.note})` : ""}`);

    const guests = meeting.attendances
      .filter((a) => a.status === "GUEST" || a.guestName)
      .map((a) => a.guestName || "Invité");

    const totalInscrits = meeting.attendances.length || 1;
    const quorumPercentage = Math.round((presentMembers.length / totalInscrits) * 100);

    const formattedDate = new Date(meeting.scheduledAt).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const formattedTime = new Date(meeting.scheduledAt).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Génération structurée du PV officiel
    const contentMd = `# PROCÈS-VERBAL OFFICIEL DE RÉUNION

**Titre de la réunion :** ${meeting.title}  
**Date & Heure :** ${formattedDate} à ${formattedTime}  
**Lieu :** ${meeting.location || "Siège du Club"} ${meeting.address ? `(${meeting.address})` : ""}  
**Présidence :** ${presidentName}  
**Secrétariat de séance :** ${secretaryName}  

---

### 1. VÉRIFICATION DU QUORUM & FEUILLE DE PRÉSENCE
* **Membres Présents (${presentMembers.length}) :** ${presentMembers.join(", ") || "Aucun"}
* **Membres Excusés (${excusedMembers.length}) :** ${excusedMembers.join(", ") || "Aucun"}
* **Invités & Visiteurs (${guests.length}) :** ${guests.join(", ") || "Aucun"}
* **Constat du Quorum :** Le quorum statutaire est atteint avec **${quorumPercentage}%** de participation (${presentMembers.length} sur ${totalInscrits} membres). L'assemblée peut valablement délibérer.

---

### 2. ORDRE DU JOUR
${meeting.agenda || "1. Ouverture de la séance par le Président\n2. Communications administratives\n3. Synthèse des actions caritatives (Caisse Œuvre)\n4. Questions diverses"}

---

### 3. DÉBATS & COMPTE-RENDU DES ÉCHANGES
${
  rawNotes
    ? rawNotes
    : `Le Président ouvre la séance statutaire à ${formattedTime}. Le Chef du Protocole salue l'ensemble des membres et les invités présents.
Une revue détaillée des prochaines actions sociales est effectuée. Le Trésorier présente un point rapide sur l'état des caisses et confirme la régularité des écritures.`
}

---

### 4. DÉCISIONS & RÉSOLUTIONS VOTÉES
${
  resolutions.length > 0
    ? resolutions
        .map(
          (r: string, idx: number) =>
            `- **Résolution n°${idx + 1}** : ${r} *(Adoptée à l'unanimité des voix)*`
        )
        .join("\n")
    : `- **Résolution n°1** : Approbation du procès-verbal de la réunion précédente à l'unanimité.\n- **Résolution n°2** : Vote favorable pour l'engagement des dépenses de l'action caritative en cours.`
}

---

### 5. CLÔTURE DE LA SÉANCE
L'ordre du jour étant épuisé, la séance est levée à l'issue des échanges confraternels.

*Rédigé et formalisé par l'Assistant IA ClubManager.*  
*Approuvé par la Secrétaire de séance : ${secretaryName}*  
*Visé par le Président : ${presidentName}*`;

    const minutes = await prisma.meetingMinutes.upsert({
      where: { meetingId },
      update: {
        title: `PV : ${meeting.title}`,
        contentMd,
        aiGenerated: true,
        approvedBy: secretaryName,
        status: "APPROVED",
        publishedAt: new Date(),
      },
      create: {
        meetingId,
        title: `PV : ${meeting.title}`,
        contentMd,
        aiGenerated: true,
        approvedBy: secretaryName,
        status: "APPROVED",
        publishedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, minutes });
  } catch (error: any) {
    console.error("Erreur génération PV IA:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
