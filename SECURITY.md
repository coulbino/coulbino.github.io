# Politique de Sécurité & Confidentialité — Portfolio Coulibaly Kolotcholoma

## 1. Mesures de sécurité appliquées
- **Content Security Policy (CSP)** : Restriction stricte des origines de scripts, styles, polices et destinations de formulaires (`default-src 'self'`).
- **Prévention XSS (Cross-Site Scripting)** : Aucun usage de `innerHTML` dans le JavaScript applicatif ; construction du DOM via `createElement` et `textContent` uniquement.
- **Protection anti-spam & validation stricte** : Champ honeypot invisible (`website-trap`), filtrage des caractères de contrôle, limites de longueur et contrôle de format e-mail/téléphone.
- **Protection des liens externes** : `rel="noopener noreferrer"` systématique et vérification de l'origine des dépôts GitHub (`https://github.com/`).
- **Confidentialité & minimisation des données** : Zéro cookie publicitaire, zéro traceur tiers et transmission directe par e-mail uniquement après consentement explicite.

## 2. Configuration de la réception des e-mails (`assets/js/config.js`)
1. Ouvrez `assets/js/config.js` et renseignez votre adresse e-mail réelle dans `RECIPIENT_EMAIL`.
2. Pour une réception automatique en arrière-plan sans ouvrir le logiciel mail du visiteur, créez un formulaire gratuit sur [formspree.io](https://formspree.io) et collez son URL dans `FORMSPREE_ENDPOINT`.
