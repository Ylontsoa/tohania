# TohanIA — Architecture

## Vue d'ensemble
TohanIA est un assistant conversationnel anonyme destiné à orienter les
personnes victimes de violences basées sur le genre à Madagascar vers
l'information, les professionnels vérifiés, et l'aide d'urgence.

## Composants
- **backend** : API Express + Prisma/PostgreSQL, moteur IA (Gemini),
  canal WhatsApp (Twilio), notifications temps réel (Socket.io).
- **widget-web** : interface publique de chat (React/Vite), anonyme,
  avec bouton de sortie rapide et bannière de consentement.
- **admin** : back-office réservé aux superviseurs (React/Vite),
  gestion de la base de connaissances, de l'annuaire, des alertes et
  de l'équipe.

## Flux critique
1. Une session anonyme est créée (jeton, pas d'identité).
2. Le consentement au traitement des données est obligatoire avant tout
   échange.
3. Chaque message est évalué par le service de risque (`risque.service.js`).
4. Si le niveau est CRITIQUE, une alerte est créée et poussée en temps
   réel aux superviseurs connectés via Socket.io.
5. Les superviseurs traitent l'alerte depuis `admin/pages/Alertes.jsx`.

## Points ouverts (décisions à prendre, pas des bugs)
- Lien numéro WhatsApp ↔ token de session dans `whatsapp.service.js`.
- Création du premier superviseur en base (à faire via un script de
  seed Prisma ou directement via `/api/admin/superviseurs` une fois un
  premier compte bootstrap créé manuellement en base).