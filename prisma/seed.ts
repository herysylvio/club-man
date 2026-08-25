import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Début du seed de la base de données (Devise : Ariary MGA)...");

  // Nettoyage préalable
  await prisma.document.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.memberDues.deleteMany();
  await prisma.duesPlan.deleteMany();
  await prisma.meetingMinutes.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.meeting.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.fundAccount.deleteMany();
  await prisma.mandateRole.deleteMany();
  await prisma.mandate.deleteMany();
  await prisma.clubMembership.deleteMany();
  await prisma.user.deleteMany();
  await prisma.club.deleteMany();

  // 1. Création des Utilisateurs
  const userPresident = await prisma.user.create({
    data: {
      email: "president.tana@lions-madagascar.mg",
      fullName: "Jean-Pierre Delamare",
      phone: "+261 34 12 345 67",
      globalRole: "USER",
    },
  });

  const userSecretaire = await prisma.user.create({
    data: {
      email: "secretaire.tana@lions-madagascar.mg",
      fullName: "Sophie Berthelot",
      phone: "+261 34 23 456 78",
      globalRole: "USER",
    },
  });

  const userTresorier = await prisma.user.create({
    data: {
      email: "tresorier.tana@lions-madagascar.mg",
      fullName: "Marc de Montmirail",
      phone: "+261 34 34 567 89",
      globalRole: "USER",
    },
  });

  const userProtocole = await prisma.user.create({
    data: {
      email: "protocole.tana@lions-madagascar.mg",
      fullName: "Claire Vasseur",
      phone: "+261 34 45 678 90",
      globalRole: "USER",
    },
  });

  const userMembre1 = await prisma.user.create({
    data: {
      email: "philippe.gautier@gmail.com",
      fullName: "Dr. Philippe Gautier",
      phone: "+261 34 56 789 01",
      globalRole: "USER",
    },
  });

  const userRotaryPresident = await prisma.user.create({
    data: {
      email: "president@rotary-tana.mg",
      fullName: "Édouard Herriot",
      phone: "+261 34 67 890 12",
      globalRole: "USER",
    },
  });

  // 2. Création du Club 1 : Lions Club Paris Doyen (ou Antananarivo)
  const lionsClub = await prisma.club.create({
    data: {
      name: "Lions Club Paris Doyen",
      slug: "lions-paris-doyen",
      type: "LIONS",
      motto: "Nous Servons (We Serve)",
      district: "District 417 / 103",
      city: "Paris / Antananarivo",
      country: "Madagascar",
      currency: "MGA",
      charterDate: new Date("1953-03-15"),
      settings: JSON.stringify({
        primaryColor: "#003366",
        accentColor: "#F2A900",
        meetingFrequency: "1er et 3ème jeudi du mois",
        defaultMeetingLocation: "Salon Pourpre - Hôtel Colbert",
      }),
    },
  });

  // 3. Création du Club 2 : Rotary Club Lyon Confluence
  const rotaryClub = await prisma.club.create({
    data: {
      name: "Rotary Club Lyon Confluence",
      slug: "rotary-lyon-confluence",
      type: "ROTARY",
      motto: "Servir d'abord (Service Above Self)",
      district: "District 9220 / 1710",
      city: "Lyon / Antananarivo",
      country: "Madagascar",
      currency: "MGA",
      charterDate: new Date("1982-10-20"),
    },
  });

  // 4. Adhésions (Memberships) pour Lions Club
  const mPresident = await prisma.clubMembership.create({
    data: {
      userId: userPresident.id,
      clubId: lionsClub.id,
      badgeNumber: "LC-75001",
      occupation: "Notaire honoraire",
      sponsorName: "Henri de Guise",
      status: "ACTIVE",
    },
  });

  const mSecretaire = await prisma.clubMembership.create({
    data: {
      userId: userSecretaire.id,
      clubId: lionsClub.id,
      badgeNumber: "LC-75002",
      occupation: "Consultante RH",
      sponsorName: "Jean-Pierre Delamare",
      status: "ACTIVE",
    },
  });

  const mTresorier = await prisma.clubMembership.create({
    data: {
      userId: userTresorier.id,
      clubId: lionsClub.id,
      badgeNumber: "LC-75003",
      occupation: "Expert-comptable",
      sponsorName: "Jean-Pierre Delamare",
      status: "ACTIVE",
    },
  });

  const mProtocole = await prisma.clubMembership.create({
    data: {
      userId: userProtocole.id,
      clubId: lionsClub.id,
      badgeNumber: "LC-75004",
      occupation: "Directrice de galerie d'art",
      status: "ACTIVE",
    },
  });

  const mMembre1 = await prisma.clubMembership.create({
    data: {
      userId: userMembre1.id,
      clubId: lionsClub.id,
      badgeNumber: "LC-75005",
      occupation: "Chirurgien ophtalmologiste",
      status: "ACTIVE",
    },
  });

  // Adhésion Rotary
  await prisma.clubMembership.create({
    data: {
      userId: userRotaryPresident.id,
      clubId: rotaryClub.id,
      badgeNumber: "RC-69001",
      occupation: "Chef d'entreprise",
      status: "ACTIVE",
    },
  });

  // 5. Mandat Annuel pour Lions Club (2025-2026)
  const mandate2025 = await prisma.mandate.create({
    data: {
      clubId: lionsClub.id,
      label: "2025-2026",
      startDate: new Date("2025-07-01"),
      endDate: new Date("2026-06-30"),
      isCurrent: true,
      status: "ACTIVE",
      motto: "Transmettre l'espoir par l'action collective",
    },
  });

  // Rôles de Bureau du Mandat 2025-2026
  await prisma.mandateRole.create({
    data: {
      membershipId: mPresident.id,
      mandateId: mandate2025.id,
      roleType: "PRESIDENT",
      customTitle: "Président de Club",
    },
  });

  await prisma.mandateRole.create({
    data: {
      membershipId: mSecretaire.id,
      mandateId: mandate2025.id,
      roleType: "SECRETARY",
      customTitle: "Secrétaire Général",
    },
  });

  await prisma.mandateRole.create({
    data: {
      membershipId: mTresorier.id,
      mandateId: mandate2025.id,
      roleType: "TREASURER",
      customTitle: "Trésorier Principal",
    },
  });

  await prisma.mandateRole.create({
    data: {
      membershipId: mProtocole.id,
      mandateId: mandate2025.id,
      roleType: "PROTOCOL",
      customTitle: "Chef du Protocole",
    },
  });

  await prisma.mandateRole.create({
    data: {
      membershipId: mMembre1.id,
      mandateId: mandate2025.id,
      roleType: "COMMISSION_LEAD",
      customTitle: "Délégué Actions Vue & Cécité",
    },
  });

  // 6. Comptes Financiers & Séparation BI-CAISSE (en Ariary MGA)
  const caisseOeuvre = await prisma.fundAccount.create({
    data: {
      clubId: lionsClub.id,
      type: "OEUVRE",
      name: "Caisse Œuvres Sociales & Dons",
      description: "Dédiée à 100% aux actions caritatives, collectes de fonds et dons du public (aucun frais de fonctionnement)",
      initialBalance: 6500000.0,
      currentBalance: 9850000.0,
      iban: "MG46 0000 4000 0100 2456 7890 123",
      currency: "MGA",
    },
  });

  const caisseAdmin = await prisma.fundAccount.create({
    data: {
      clubId: lionsClub.id,
      type: "ADMINISTRATIVE",
      name: "Caisse Administrative (Fonctionnement)",
      description: "Gestion interne : cotisations membres, repas des réunions statutaires, assurances, cotisations internationales",
      initialBalance: 2400000.0,
      currentBalance: 3950000.0,
      iban: "MG46 0000 4000 0100 2456 7890 456",
      currency: "MGA",
    },
  });

  // 7. Transactions Financières réalistes (en Ariary MGA)
  // Caisse Œuvre
  await prisma.transaction.createMany({
    data: [
      {
        accountId: caisseOeuvre.id,
        mandateId: mandate2025.id,
        type: "INCOME",
        category: "Collecte & Action Caritative",
        amount: 4200000.0,
        date: new Date("2025-11-15"),
        description: "Recettes de la Vente aux enchères caritative d'art",
        status: "VALIDATED",
      },
      {
        accountId: caisseOeuvre.id,
        mandateId: mandate2025.id,
        type: "INCOME",
        category: "Don Entreprise Partenaire",
        amount: 1500000.0,
        date: new Date("2025-12-05"),
        description: "Mécénat entreprise partenaire pour la santé visuelle",
        status: "VALIDATED",
      },
      {
        accountId: caisseOeuvre.id,
        mandateId: mandate2025.id,
        type: "EXPENSE",
        category: "Versement Bénéficiaire",
        amount: 2350000.0,
        date: new Date("2026-01-20"),
        description: "Financement des consultations et lunettes pour enfants défavorisés",
        status: "VALIDATED",
      },
    ],
  });

  // Caisse Administrative
  await prisma.transaction.createMany({
    data: [
      {
        accountId: caisseAdmin.id,
        mandateId: mandate2025.id,
        type: "INCOME",
        category: "Cotisations Annuelles",
        amount: 2880000.0,
        date: new Date("2025-09-10"),
        description: "Encaissement cotisations 1er semestre (8 membres)",
        status: "VALIDATED",
      },
      {
        accountId: caisseAdmin.id,
        mandateId: mandate2025.id,
        type: "EXPENSE",
        category: "Cotisations Internationales & District",
        amount: 720000.0,
        date: new Date("2025-10-01"),
        description: "Per capita Lions Clubs International & District",
        status: "VALIDATED",
      },
      {
        accountId: caisseAdmin.id,
        mandateId: mandate2025.id,
        type: "EXPENSE",
        category: "Repas & Réunions",
        amount: 610000.0,
        date: new Date("2025-12-18"),
        description: "Dîner de fin d'année statutaire",
        status: "VALIDATED",
      },
    ],
  });

  // 8. Réunions & Présences
  const nextMeeting = await prisma.meeting.create({
    data: {
      clubId: lionsClub.id,
      mandateId: mandate2025.id,
      type: "STATUTORY",
      title: "Dîner Statutaire & Conférence : 'L'IA au service de la santé visuelle'",
      description: "Intervention du Professeur Baudouin suivie du dîner statutaire.",
      scheduledAt: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
      location: "Salon Pourpre - Hôtel Colbert",
      address: "Antaninarenina, Antananarivo",
      mealCost: 45000.0,
      agenda: `### Ordre du Jour
1. 19h30 : Accueil des membres et des invités par le Chef du Protocole
2. 20h00 : Mot d'ouverture du Président Jean-Pierre Delamare
3. 20h15 : Conférence thématique
4. 21h00 : Dîner statutaire et échanges
5. 22h30 : Point d'étape sur les actions caritatives (Caisse Œuvre)
6. 23h00 : Clôture de la séance et sonnerie de cloche`,
      status: "SCHEDULED",
    },
  });

  const pastMeeting = await prisma.meeting.create({
    data: {
      clubId: lionsClub.id,
      mandateId: mandate2025.id,
      type: "BOARD",
      title: "Réunion de Bureau #4 - Préparation Gala de Bienfaisance",
      description: "Validation du budget prévisionnel et des partenaires.",
      scheduledAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      location: "Cabinet Delamare & Associés",
      address: "Antananarivo",
      status: "COMPLETED",
    },
  });

  // Présences
  await prisma.attendance.createMany({
    data: [
      { meetingId: pastMeeting.id, membershipId: mPresident.id, status: "PRESENT" },
      { meetingId: pastMeeting.id, membershipId: mSecretaire.id, status: "PRESENT" },
      { meetingId: pastMeeting.id, membershipId: mTresorier.id, status: "PRESENT" },
      { meetingId: pastMeeting.id, membershipId: mProtocole.id, status: "EXCUSED", note: "Déplacement professionnel" },
    ],
  });

  // Procès-Verbal (PV)
  await prisma.meetingMinutes.create({
    data: {
      meetingId: pastMeeting.id,
      title: "Procès-Verbal : Réunion de Bureau #4",
      contentMd: `# Procès-Verbal de la Réunion de Bureau #4
**Date :** Il y a 14 jours  
**Présidence :** Jean-Pierre Delamare  
**Secrétaire de séance :** Sophie Berthelot  

## 1. Budget Gala de Bienfaisance
Le Trésorier Marc de Montmirail a présenté le budget estimatif. Les charges fixes sont estimées à 2 400 000 Ar (Caisse Admin) et les bénéfices attendus pour l'action caritative à 8 500 000 Ar (Caisse Œuvre).

## 2. Décisions prises
- Vote à l'unanimité pour le traiteur sélectionné.
- Lancement des invitations le 1er mars 2026.
- Relance des cotisations du 2e semestre.

*Rédigé automatiquement avec l'assistant IA et validé par la Secrétaire de séance.*`,
      aiGenerated: true,
      approvedBy: "Sophie Berthelot",
      status: "APPROVED",
      publishedAt: new Date(),
    },
  });

  // 9. Plan de Cotisation & Échéancier (en Ariary MGA)
  const duesPlan = await prisma.duesPlan.create({
    data: {
      clubId: lionsClub.id,
      mandateId: mandate2025.id,
      title: "Cotisation Annuelle 2025-2026 (Quote-part internationale & fonctionnement)",
      totalAmount: 360000.0,
      periodicity: "SEMI_ANNUAL",
      dueDate: new Date("2026-03-31"),
    },
  });

  await prisma.memberDues.createMany({
    data: [
      {
        duesPlanId: duesPlan.id,
        membershipId: mPresident.id,
        amountDue: 360000.0,
        amountPaid: 360000.0,
        status: "PAID",
        lastPaymentDate: new Date("2025-09-02"),
      },
      {
        duesPlanId: duesPlan.id,
        membershipId: mSecretaire.id,
        amountDue: 360000.0,
        amountPaid: 360000.0,
        status: "PAID",
        lastPaymentDate: new Date("2025-09-05"),
      },
      {
        duesPlanId: duesPlan.id,
        membershipId: mTresorier.id,
        amountDue: 360000.0,
        amountPaid: 360000.0,
        status: "PAID",
        lastPaymentDate: new Date("2025-09-01"),
      },
      {
        duesPlanId: duesPlan.id,
        membershipId: mProtocole.id,
        amountDue: 360000.0,
        amountPaid: 180000.0,
        status: "PARTIAL",
        lastPaymentDate: new Date("2025-09-15"),
        notes: "Solde de 180 000 Ar attendu fin mars",
      },
      {
        duesPlanId: duesPlan.id,
        membershipId: mMembre1.id,
        amountDue: 360000.0,
        amountPaid: 0.0,
        status: "OVERDUE",
        notes: "Relance effectuée le 10 février",
      },
    ],
  });

  // 10. Campagne d'action caritative
  await prisma.campaign.create({
    data: {
      clubId: lionsClub.id,
      mandateId: mandate2025.id,
      title: "Opération Santé Visuelle & Équipement Enfants 2026",
      description: "Dépistage et fourniture de lunettes et soins ophtalmologiques pour 250 enfants scolarisés.",
      targetAmount: 12000000.0,
      raisedAmount: 7850000.0,
      status: "ACTIVE",
      startDate: new Date("2025-10-01"),
      endDate: new Date("2026-05-30"),
      partnerNames: "Partenaires Locaux, Mairie, Clinique Ophtalmologique",
    },
  });

  console.log("✅ Seed en Ariary MGA terminé avec succès !");
}

main()
  .catch((e) => {
    console.error("❌ Erreur pendant le seed :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
