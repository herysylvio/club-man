# SaaS Multi-Clubs de Service – PRD (Antigravity Google)

### TL;DR

Ce projet vise à créer une plateforme SaaS universelle pour la gestion de clubs de service (Lions, Rotary, Kiwanis et assimilés) développée exclusivement avec Antigravity de Google. Elle adressera les besoins essentiels : gestion des membres, réunions, cotisations, finances (avec séparation des caisses), collecte de fonds, communication, et administration annuelle de mandat. L’objectif est la modularité et la personnalisation multi-clubs dès la V1.

---

## Goals

### Business Goals

* Permettre à tout club de service d’opérer efficacement via une plateforme unique (objectif : 100 clubs actifs la première année).
* Réduire de 60 % le temps d’administration mensuelle des secrétaires/trésoriers.
* Atteindre une satisfaction utilisateur >85 % au bout de 6 mois.
* Créer un socle common codebase ré-exploitable pour élargir le marché (scalabilité régionale et sectorielle).

### User Goals

* Faciliter la gestion courante du club (réunions, suivis, cotisations, communications) sans expertise technique.
* Garantir lisibilité, sécurité et rapidité pour la gestion financière (caisse œuvre vs administrative).
* Personnalisation de l’expérience selon l’organisation (labels, statuts, types d’événements...)
* Consultation/partage facilité des documents clés (PV, budgets, etc.) pour tous les membres.

### Non-Goals

* Gestion des clubs sportifs ou associatifs très différents du modèle de service (hors process typiques Lions/Rotary/Kiwanis).
* Customisation complexe sur-mesure par club (ex : logique métier très spécifique propre à une région unique).
* Intégration native avec des ERP/suites comptables externes (v1 = gestion interne 100 %).

---

## User Stories

**Persona Admin (Président/Secrétaire/Trésorier)**

* En tant qu’admin, je veux créer un cycle de mandat et tout remettre à zéro en un clic, pour démarrer chaque année proprement.
* En tant que trésorier, je veux enregistrer rapidement des entrées/sorties dans chaque caisse, et voir en un clic l’état des finances distinguées.
* En tant que secrétaire, je veux pouvoir générer, archiver et envoyer automatiquement un procès-verbal de réunion.

**Persona Membre**

* En tant que membre, je veux recevoir des rappels de réunion, signaler mon absence/retard facilement et accéder au calendrier du club.
* En tant que membre, je veux consulter mes cotisations réglées et à venir, ainsi que les prochaines actions du club.

**Persona Partenaire externe**

* En tant que partenaire, je veux être informé des événements ouverts et collectes de fonds, pour y participer ou contribuer.

---

## Functional Requirements

* Gestion des Membres (Priorité : Haute) -- Annuaire membres, gestion statuts/mandats, rôles personnalisables -- Import/export simplifié (Google Sheets, CSV) -- Gestion des accès/profils (user, admin, trésorier, etc.)


* Gestion des Réunions (Priorité : Haute) -- Planning réunions, invitations, suivi absences/retards -- Génération/archivage PV automatisés (avec IA)

* Trésorerie & Cotisations (Priorité : Haute) -- Suivi entrées/sorties par caisse distincte (œuvre, administrative) -- Cotisations : échéanciers, suivi paiements, relances -- Rapports synthétiques/export Excel/Google Sheets

* Collectes de Fonds & Partenariats (Priorité : Moyenne) -- Modules Campagne, inscriptions dons/événements -- Communication ciblée vers partenaires externes

* Documentation & Communication (Priorité : Haute) -- Gestion des docs partagés, PV, budgets, émargements -- Emails/newsletters internes, notifications push membres -- Notifications automatisées (SMS/email, API Google)

* Paramétrage de Mandat (Priorité : Haute) -- Choix année club, remise à zéro annuelle, gestion bureau, historiques archivés

---

## User Experience

**Entry Point & First-Time User Experience**

* Accès via une landing page générique, création de club (choix template Lions/Rotary/Personnalisation).
* Onboarding guidé : paramétrage cycle de mandat, invitation membres, import initial du listing.
* Assistance contextuelle (FAQ, chat/IA Google, tuto vidéo court).

**Core Experience**

* **Step 1 :** L’utilisateur accède à son tableau de bord selon son rôle.
  * Interface épurée, mobile first, accès rapide à toutes les fonctions courantes/messagerie.
* **Step 2** : Consultation/planning des réunions ou accès aux dernières actions/finances.
  * Filtres rapides, rappels visuels pour échéances (cotisations, réunions).
* **Step 3** : Lors d’une réunion, génération automatique d’une feuille de présence et d’un PV pré-rempli via modèle IA.
  * Possibilité d’éditer, valider, stocker et partager le PV,
* **Step 4 :** Suivi de la trésorerie : visualisation états des deux caisses, ajout d’opérations (+/−), génération automatique de rapport mensuel.
* **Step 5** : Gestion campagne de dons / événements, diffusion automatique invitation partenaires.

**Advanced Features & Edge Cases**

* Historisation complète des modifications sur tous les modules sensibles (éditions docs, mouvement caisse).
* Gestion des accès granulaire : certains modules visibles uniquement par le bureau (finances, paramétrage), docs publics/privés.
* Rapports personnalisés, exports CSV/Google Sheets.

**UI/UX Highlights**

* Éléments adaptatifs mobiles, accessibilité AA/AAA.
* Process de “reset” annuel ultra-clair, confirmation + backup automatique.
* Moteur de recherche interne cross-module (docs, membres, réunions, transactions).

---

## Narrative

Dans un contexte où la plupart des clubs de service font face à une surcharge d’administration et à la difficulté d’attirer des responsables bénévoles, cette plateforme propose une révolution digitale : tout le socle administratif, financier et de communication du club est centralisé, intuitif, et accessible même pour des non-spécialistes IT. Grâce à un cycle annuel automatisé, les prises de mandat deviennent sereines, la mémoire du club n’est jamais perdue lors du renouvellement, et les membres se concentrent à nouveau sur l’essentiel : servir la communauté. L’intégration des APIs Google permet de fluidifier la génération de rapports, l’envoi d’emails, et le suivi temps-réel depuis n’importe quel appareil. La première version, modulaire et multi-clubs, doit permettre à chaque structure de personnaliser son expérience tout en tirant bénéfice de process éprouvés, facilitant également l’attraction de clubs partenaires. Au final, chaque club retrouve efficacité, transparence, et attractivité au quotidien.

---

## Success Metrics

### User-Centric Metrics

* Adoption : % de clubs créés et actifs sur 3 mois
* Satisfaction : score NPS et feedback onboarding
* Taux d’utilisation modules clés (réunions, finances, docs)

### Business Metrics

* Nombre de clubs abonnés / conversions par canal
* Réduction du temps passé à la gestion admin / mois
* Taux de renouvellement à l’année

### Technical Metrics

* Disponibilité >99,5 %
* Performance (temps d’accès moyen <700ms sur les modules principaux)
* Taux de bug critique en production (objectif ≤1/mois, résolu <48h)

### Tracking Plan

* Création de club
* Ajout/suppression de membre
* Création/réunion/édition PV
* Mouvement financier
* Envoi/lecture de notifications
* Actions d’administration annuelle (reset, import/export, changement bureau)

---

## Technical Considerations

### Technical Needs

* Backend scalable sur Antigravity/Google Cloud
* Modèle de données extensible (clubs, membres, évènements, finances, docs, campagnes)
* UI responsive (PWA ou web app mobile first)
* Authentification OAuth (Google/Email)
* IA Google intégrée sur génération documents/alertes

### Integration Points

* Google Workspace (Docs, Sheets, Drive, Emails, Auth)
* API SMS/email pour notifications
* Connecteurs pour exports (CSV, Sheets, Data Studio)

### Data Storage & Privacy

* Google Cloud Storage, encrypté, RGPD-compliant
* Droits d’accès granulaire, backups automatiques
* Modules purge/log à la demande (transparence aux clubs)

### Scalability & Performance

* Architecture stateless, scaling auto et database transactionnelles Google
* Objectif : 10–1000 clubs sans modification d’infra (V1)

### Potential Challenges

* Adoption initiale (formations, import historiques, onboarding)
* Séparation stricte caisses et reports financiers juste
* Facilité d’usage sur mobile par des non-spécialistes
* Gestion fine des permissions intra-club, flexibilité vs simplicité

---

## Milestones & Sequencing

### Project Estimate

* Medium project : 2–4 weeks (socle minimal, architecture modulaire, UI + core features)

### Team Size & Composition

* Small Team : 2–3 personnes (Produit/PO : 1, Dev principal : 1, Support IA UI/UX : 0,5)

### Suggested Phases

**Phase 1 : Architecture & Mise en place Antigravity (1 semaine)**

* Deliverables : modèles de données, auth, workflows généraux, mockup UI
* Dependencies : accès Google Cloud complet

**Phase 2 : Modules Membres, Meetings, Trésorerie (1 semaine)**

* Deliverables : annuaire, planning/gestion réunion, finance bi-caisse, reporting basique
* Dependencies : tests sécurité accès rôles, intégration Sheets/Docs

**Phase 3 : Communication, Documentation, Automatisation annuelle (1 semaine)**

* Deliverables : email/newsletters, stockage/partage docs, reset mandat, import/export
* Dependencies : intégration Google API, tests onboarding utilisateurs

**Phase 4 : Pilote et Optimisation UX/Performance (1 semaine)**

* Deliverables : retours early adopters, corrections, documentation utilisateur finale
* Dependencies : clubs pilotes, gestion feedback, backup/restore