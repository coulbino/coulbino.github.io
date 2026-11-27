# Portfolio Professionnel — Coulibaly Kolotcholoma (`coulbino`) — Version 2

Portfolio responsive, fluide et sécurisé présentant mon parcours en **Licence 3 Informatique (Bases de Données & Génie Logiciel)** à l'Université Alassane Ouattara de Bouaké, mes compétences (**Python, Java, PHP, JavaScript, HTML5, CSS3, SQL**) et mes réalisations.

## Architecture modulaire

```text
portfolio-coulbino-v2/
├── index.html                  # Structure sémantique, accessibilité et CSP
├── README.md                   # Documentation et guide de configuration e-mail
├── SECURITY.md                 # Politique de sécurité et confidentialité
└── assets/
    ├── css/
    │   ├── tokens.css          # Variables de design, palette et transitions fluides
    │   ├── layout.css          # Grilles fluides (auto-fit / clamp), navigation mobile
    │   └── components.css      # Cartes, modale, formulaires responsives
    └── js/
        ├── config.js           # Configuration de votre adresse e-mail de réception
        ├── projects-data.js    # Fiches d'architecture des projets
        ├── security.js         # Sanitisation, validation et génération mailto sécurisée
        └── main.js             # Animations IntersectionObserver, filtres, modale et envoi
```

## Activer la réception des e-mails en 1 minute
1. Ouvrez `assets/js/config.js`.
2. Remplacez `coulibaly.kolotcholoma@exemple.com` par votre véritable adresse e-mail.
3. *(Optionnel)* Créez un compte gratuit sur **Formspree.io** et collez l'URL du formulaire dans `FORMSPREE_ENDPOINT` pour recevoir les messages directement dans votre boîte mail en un clic.
