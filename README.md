# 🦁 ClubMan - SaaS Multi-Clubs de Service

> **Plateforme de gestion moderne et tout-en-un pour clubs de service** (*Lions Clubs*, *Rotary International*, *Kiwanis*, *Inner Wheel*, et clubs indépendants).

![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React 19](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)
![Currency MGA](https://img.shields.io/badge/Devise-Ariary%20MGA-emerald?style=for-the-badge)

---

## 🌟 Fonctionnalités Clés

### 1. 💰 Règle d'Or de la Trésorerie Bi-Caisse
* **Séparation comptable étanche et obligatoire** :
  * 🟢 **Caisse Œuvres Sociales (100% Caritatif)** : Dons du public, mécénat d'entreprise, tombolas et actions sociales sans **aucun frais de fonctionnement**.
  * 🔵 **Caisse Administrative (Fonctionnement Club)** : Cotisations annuelles des membres, quotes-parts des repas statutaires, assurances et cotisations internationales.
* **Analyses & Graphiques Recharts** : Suivi des flux mensuels et répartition circulaire des fonds en Ariary MGA.
* **Gestionnaire de Cotisations** : Suivi individuel des cotisations annuelles (360 000 Ar) et relances automatiques en un clic.

### 2. 👥 Annuaire & Gestion des Membres
* **Fiches profils enrichies** : Jauge d'assiduité calculée en direct, statut de cotisation, parrain d'intronisation et historique des rôles.
* **Importation / Exportation CSV** : Intégration en masse des membres existants avec prévisualisation des colonnes et export en 1 clic.

### 3. 📅 Réunions, Émargement & Studio PV IA
* **Pointage & Quorum en Temps Réel** : Émargement numérique des présents, excusés (avec motifs) et invités avec vérification automatique du quorum statutaire (50% + 1).
* **Studio PV par IA** : Saisie des notes brutes par le secrétaire et génération instantanée du procès-verbal officiel formaté (éditable en Markdown, exportable en PDF).

### 4. 🎯 Actions Sociales & Levées de Fonds
* **Pilotage des campagnes de bienfaisance** financées par la Caisse Œuvre.
* **Suivi des objectifs** en Ariary MGA avec jauges d'avancement et partenaires donateurs mécènes.

### 5. 🔄 Passation Annuelle de Mandat (Rollover 1-Click)
* **Cycle annuel respecté** (1er juillet - 30 juin).
* **Assistant guidé en 4 étapes** : Clôture de l'exercice sortant, nouveau bureau élu, et report automatique des soldes des 2 Caisses sans perte d'historique.
* **Générateur de Bilan Annuel Consolidé** : Rapport officiel tripartite (Moral, Impact Social, Comptes Certifiés) prêt à imprimer pour l'AG et le Gouverneur de District.

### 6. 📁 Espace Documentaire & 📬 Communications
* **Contrôle d'accès RBAC** (🌐 Public, 👥 Membres, 🔒 Bureau Uniquement).
* **Modèles de messages prédéfinis** (Convocations, Lettres du Président, Rappels de cotisations, Flashs d'action sociale).

---

## 🛠️ Stack Technique

* **Framework** : [Next.js 15](https://nextjs.org/) (App Router, Server Actions & Route Handlers)
* **UI & Style** : React 19, Tailwind CSS, Radix UI, Lucide Icons, Recharts
* **Base de Données & ORM** : Prisma ORM (SQLite en local, compatible PostgreSQL en production)
* **Langage & Typage** : TypeScript 100% strict (0 erreur de compilation)

---

## 🚀 Démarrage Rapide

### 1. Cloner le projet
```bash
git clone <URL_DU_REPO>
cd club-man
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Initialiser la base de données
```bash
# Génération du client Prisma
npm run prisma:generate

# Migration de la base locale
npx prisma db push

# Alimentation des données de test (en Ariary MGA)
npm run prisma:seed
```

### 4. Lancer le serveur de développement
```bash
npm run dev
```
Accédez ensuite à [http://localhost:3000](http://localhost:3000).

---

## 🏛️ Structure du Projet

```
├── prisma/
│   ├── schema.prisma       # Modèle relationnel multi-tenant et bi-caisse
│   └── seed.ts             # Données d'exemple complètes en Ariary MGA
├── src/
│   ├── app/                # Pages App Router (dashboard, treasury, members, meetings, etc.)
│   ├── components/         # Composants UI, widgets, modales et graphiques
│   ├── lib/                # Services métiers (club, treasury, mandate, meeting) et utils
│   └── types/              # Définitions TypeScript et templates de clubs
```

---

## 📄 Licence
Projet développé sous licence MIT.
