import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Mock stored communications in memory or document model
let mockCommunications = [
  {
    id: "comm-1",
    title: "Convocation : Réunion Statutaire & Conférence du 30 Mars",
    type: "CONVOCATION",
    target: "ALL_MEMBERS",
    sentAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
    senderName: "Sophie Berthelot (Secrétaire)",
    recipientsCount: 15,
    openRate: "87%",
    subject: "Convocation officielle - Dîner Conférence au Méridien Étoile",
    content: `Chers Amis Lions,

Vous êtes chaleureusement conviés à notre prochaine réunion statutaire qui se tiendra le jeudi 30 mars 2026 à 19h30 au Salon Pourpre de l'Hôtel Le Méridien Étoile.

À l'ordre du jour :
1. Accueil du Protocole et ouverture par le Président Jean-Pierre Delamare
2. Conférence du Professeur Baudouin sur la santé visuelle
3. Dîner statutaire et échanges confraternels
4. Point d'étape sur l'opération Chiens Guides d'Aveugles (Caisse Œuvre)

Merci de bien vouloir confirmer votre présence et le nombre de vos invités sur la plateforme avant mardi soir afin de calibrer les réservations traiteur.

Amitiés lionnes,
Sophie Berthelot, Secrétaire`,
  },
  {
    id: "comm-2",
    title: "Lettre Mensuelle du Président - Bilan de mi-mandat",
    type: "NEWSLETTER",
    target: "ALL_MEMBERS",
    sentAt: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString(),
    senderName: "Jean-Pierre Delamare (Président)",
    recipientsCount: 15,
    openRate: "93%",
    subject: "Le mot du Président - Février 2026",
    content: `Chères et chers amis,

À mi-parcours de notre mandat 2025-2026, je tiens à saluer l'engagement exceptionnel de chacun d'entre vous. Grâce à notre vente caritative d'art contemporain, notre Caisse Œuvre a pu collecter plus de 5 700 € dédiés à nos actions sociales phares.

Continuons à servir avec enthousiasme et générosité.

Fidèlement vôtre,
Jean-Pierre Delamare, Président`,
  },
  {
    id: "comm-3",
    title: "Rappel Amical : Règlement des Cotisations du 2e Semestre",
    type: "REMINDER",
    target: "OVERDUE_ONLY",
    sentAt: new Date(Date.now() - 25 * 24 * 3600 * 1000).toISOString(),
    senderName: "Marc de Montmirail (Trésorier)",
    recipientsCount: 3,
    openRate: "100%",
    subject: "Appel de cotisation - 2e Semestre Mandat 2025-2026",
    content: `Cher ami,

Sauf erreur ou omission de notre part, nous vous rappelons que l'échéance pour le règlement de la quote-part du second semestre (180,00 €) est fixée au 31 mars 2026.

Le règlement peut s'effectuer par virement direct sur le compte de la Caisse Administrative du club (IBAN disponible sur votre espace).

Bien amicalement,
Marc de Montmirail, Trésorier`,
  },
];

export async function GET() {
  return NextResponse.json({ communications: mockCommunications });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, type = "ANNOUNCEMENT", target = "ALL_MEMBERS", subject, content, senderName = "Jean-Pierre Delamare" } = body;

    if (!title || !subject || !content) {
      return NextResponse.json({ error: "Tous les champs obligatoires doivent être renseignés." }, { status: 400 });
    }

    const newComm = {
      id: `comm-${Date.now()}`,
      title,
      type,
      target,
      sentAt: new Date().toISOString(),
      senderName,
      recipientsCount: target === "OVERDUE_ONLY" ? 3 : target === "BOARD_ONLY" ? 5 : 15,
      openRate: "100%",
      subject,
      content,
    };

    mockCommunications = [newComm, ...mockCommunications];

    return NextResponse.json({ success: true, communication: newComm });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
