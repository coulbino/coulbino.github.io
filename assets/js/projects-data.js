'use strict';

window.PORTFOLIO_PROJECTS = Object.freeze({
  tiana: Object.freeze({
    kicker: 'ARCHITECTURE WEB & BASE DE DONNÉES · PHP / MYSQL',
    title: 'Tiana — Boutique E-Commerce Transactionnelle',
    repoUrl: 'https://github.com/coulbino/E-Commercer_TIANA',
    sections: [
      {
        heading: 'Contexte & objectifs fonctionnels',
        body: 'Développement d’une plateforme de vente en ligne complète permettant la consultation d’un catalogue structuré, la gestion du panier client, la validation de commande et le pilotage des stocks depuis un espace d’administration.'
      },
      {
        heading: 'Conception base de données & intégrations',
        body: 'Modélisation relationnelle sous MySQL (utilisateurs, produits, commandes, lignes de commande) et intégration de PHPMailer avec relais SMTP Brevo pour l’envoi automatique de confirmations transactionnelles.'
      },
      {
        heading: 'Mesures de sécurité appliquées',
        body: 'Contrôle des entrées côté serveur, cloisonnement des routes d’administration par session authentifiée et séparation entre configuration sensible et code applicatif.'
      }
    ]
  }),
  gbekestock: Object.freeze({
    kicker: 'SOLUTION MÉTIER TERRAIN · BOUAKÉ',
    title: 'GbêkêStock — Suivi d’Inventaire en Temps Réel',
    repoUrl: 'https://github.com/coulbino/gbekestock',
    sections: [
      {
        heading: 'Contexte & besoins des commerçants',
        body: 'Application pensée pour les boutiques de proximité et dépôts à Bouaké afin de suivre l’état des stocks en FCFA, enregistrer chaque vente en un clic au comptoir et anticiper les réapprovisionnements.'
      },
      {
        heading: 'Architecture front-end & évolutivité',
        body: 'Calculs réactifs en mémoire sur les indicateurs clés (références actives, unités disponibles, valorisation cumulée, ruptures), conçu pour évoluer vers une persistance PostgreSQL (Neon) ou API REST.'
      },
      {
        heading: 'Mesures de sécurité appliquées',
        body: 'Neutralisation systématique des caractères HTML avant rendu dans le tableau (prévention XSS) et validation stricte des quantités entières et montants unitaires.'
      }
    ]
  }),
  segmentation: Object.freeze({
    kicker: 'DATA SCIENCE & ANALYTIQUE · PYTHON',
    title: 'Tableau de Bord & Segmentation Client Automatisée',
    repoUrl: 'https://github.com/coulbino/dashboard-segmentation-clients-auto',
    sections: [
      {
        heading: 'Contexte & valeur métier',
        body: 'Exploitation de données clients pour dégager des groupes comportementaux distincts et faciliter le ciblage des actions de fidélisation.'
      },
      {
        heading: 'Pipeline de traitement',
        body: 'Préparation des données, calcul d’indicateurs descriptifs et restitution claire sous forme de tableau de bord analytique.'
      },
      {
        heading: 'Gouvernance & confidentialité',
        body: 'Travail effectué sur jeux de données anonymisés afin de préserver la confidentialité des personnes tout en garantissant la pertinence statistique.'
      }
    ]
  })
});
