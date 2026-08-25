export type ClubType = "LIONS" | "ROTARY" | "KIWANIS" | "CUSTOM";

export type MandateRoleType =
  | "PRESIDENT"
  | "VICE_PRESIDENT"
  | "SECRETARY"
  | "ASSISTANT_SECRETARY"
  | "TREASURER"
  | "ASSISTANT_TREASURER"
  | "PROTOCOL"
  | "PAST_PRESIDENT"
  | "COMMISSION_LEAD"
  | "DIRECTOR"
  | "MEMBER";

export type AccountType = "OEUVRE" | "ADMINISTRATIVE";

export type TransactionType = "INCOME" | "EXPENSE";

export type MeetingType =
  | "STATUTORY"
  | "BOARD"
  | "COMMISSION"
  | "GALA"
  | "ASSEMBLY"
  | "GENERAL_CONFERENCE";

export type MeetingStatus = "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type AttendanceStatus = "PRESENT" | "EXCUSED" | "ABSENT" | "LATE" | "GUEST";

export type DuesPaymentStatus = "PAID" | "PARTIAL" | "PENDING" | "OVERDUE";

export interface ClubTemplateConfig {
  name: string;
  badgeLabel: string;
  defaultMotto: string;
  primaryColor: string;
  accentColor: string;
  roleLabels: Record<MandateRoleType, string>;
  meetingTypes: { value: MeetingType; label: string }[];
  defaultCaisseOeuvreName: string;
  defaultCaisseAdminName: string;
}

export const CLUB_TEMPLATES: Record<ClubType, ClubTemplateConfig> = {
  LIONS: {
    name: "Lions Clubs International",
    badgeLabel: "Lions Club",
    defaultMotto: "Nous Servons (We Serve)",
    primaryColor: "#003366",
    accentColor: "#F2A900",
    defaultCaisseOeuvreName: "Caisse Œuvres Sociales & Caritatives",
    defaultCaisseAdminName: "Caisse Administrative & Fonctionnement",
    roleLabels: {
      PRESIDENT: "Président de Club",
      VICE_PRESIDENT: "1er Vice-Président",
      SECRETARY: "Secrétaire",
      ASSISTANT_SECRETARY: "Secrétaire Adjoint",
      TREASURER: "Trésorier",
      ASSISTANT_TREASURER: "Trésorier Adjoint",
      PROTOCOL: "Chef du Protocole",
      PAST_PRESIDENT: "Past-Président Immédiat",
      COMMISSION_LEAD: "Président de Commission",
      DIRECTOR: "Membre du Conseil d'Administration",
      MEMBER: "Membre Actif",
    },
    meetingTypes: [
      { value: "STATUTORY", label: "Réunion Statutaire (Dîner/Déjeuner)" },
      { value: "BOARD", label: "Conseil d'Administration / Bureau" },
      { value: "COMMISSION", label: "Commission d'Action" },
      { value: "ASSEMBLY", label: "Assemblée Générale" },
      { value: "GALA", label: "Soirée de Gala / Passation de Pouvoirs" },
      { value: "GENERAL_CONFERENCE", label: "Conférence / Invité Extérieur" },
    ],
  },
  ROTARY: {
    name: "Rotary International",
    badgeLabel: "Rotary Club",
    defaultMotto: "Servir d'abord (Service Above Self)",
    primaryColor: "#0C3C60",
    accentColor: "#F7A81B",
    defaultCaisseOeuvreName: "Caisse Fondation & Actions d'Intérêt Public",
    defaultCaisseAdminName: "Caisse Fonctionnement du Club",
    roleLabels: {
      PRESIDENT: "Président",
      VICE_PRESIDENT: "Vice-Président",
      SECRETARY: "Secrétaire",
      ASSISTANT_SECRETARY: "Secrétaire Adjoint",
      TREASURER: "Trésorier",
      ASSISTANT_TREASURER: "Trésorier Adjoint",
      PROTOCOL: "Protocole / Sergent d'armes",
      PAST_PRESIDENT: "Past-Président",
      COMMISSION_LEAD: "Responsable d'Action",
      DIRECTOR: "Administrateur",
      MEMBER: "Rotarien",
    },
    meetingTypes: [
      { value: "STATUTORY", label: "Réunion Hebdomadaire Statutaire" },
      { value: "BOARD", label: "Comité de Direction" },
      { value: "COMMISSION", label: "Réunion de Commission" },
      { value: "ASSEMBLY", label: "Assemblée Générale" },
      { value: "GALA", label: "Passation de Collier / Soirée Annuelle" },
      { value: "GENERAL_CONFERENCE", label: "Conférence Inter-Clubs" },
    ],
  },
  KIWANIS: {
    name: "Kiwanis International",
    badgeLabel: "Kiwanis Club",
    defaultMotto: "Servir les enfants du monde",
    primaryColor: "#005596",
    accentColor: "#002F6C",
    defaultCaisseOeuvreName: "Caisse des Œuvres de l'Enfance",
    defaultCaisseAdminName: "Caisse d'Administration Interne",
    roleLabels: {
      PRESIDENT: "Président",
      VICE_PRESIDENT: "Vice-Président",
      SECRETARY: "Secrétaire",
      ASSISTANT_SECRETARY: "Secrétaire Adjoint",
      TREASURER: "Trésorier",
      ASSISTANT_TREASURER: "Trésorier Adjoint",
      PROTOCOL: "Responsable Protocole",
      PAST_PRESIDENT: "Lieutenant-Gouverneur / Past-Président",
      COMMISSION_LEAD: "Responsable Action Enfance",
      DIRECTOR: "Administrateur",
      MEMBER: "Membre Kiwanien",
    },
    meetingTypes: [
      { value: "STATUTORY", label: "Réunion Statutaire" },
      { value: "BOARD", label: "Réunion de Bureau" },
      { value: "COMMISSION", label: "Commission Enfance" },
      { value: "ASSEMBLY", label: "Assemblée Générale" },
      { value: "GALA", label: "Gala de Bienfaisance" },
      { value: "GENERAL_CONFERENCE", label: "Action terrain / Distribution" },
    ],
  },
  CUSTOM: {
    name: "Club de Service Indépendant",
    badgeLabel: "Club de Service",
    defaultMotto: "Agir ensemble pour la communauté",
    primaryColor: "#1e293b",
    accentColor: "#3b82f6",
    defaultCaisseOeuvreName: "Caisse Projets & Dons",
    defaultCaisseAdminName: "Caisse Gestion Interne",
    roleLabels: {
      PRESIDENT: "Président",
      VICE_PRESIDENT: "Vice-Président",
      SECRETARY: "Secrétaire",
      ASSISTANT_SECRETARY: "Secrétaire Adjoint",
      TREASURER: "Trésorier",
      ASSISTANT_TREASURER: "Trésorier Adjoint",
      PROTOCOL: "Protocole",
      PAST_PRESIDENT: "Ancien Président",
      COMMISSION_LEAD: "Chef de Projet",
      DIRECTOR: "Membre du Bureau",
      MEMBER: "Membre",
    },
    meetingTypes: [
      { value: "STATUTORY", label: "Réunion Ordinaire" },
      { value: "BOARD", label: "Réunion de Bureau" },
      { value: "COMMISSION", label: "Groupe de Travail" },
      { value: "ASSEMBLY", label: "Assemblée Générale" },
      { value: "GALA", label: "Événement Spécial" },
      { value: "GENERAL_CONFERENCE", label: "Conférence" },
    ],
  },
};
