const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { verifierConsentement } = require('../middlewares/consentement.middleware');
const { evaluerRisque } = require('../services/risque.service');
const { genererReponse } = require('../services/ia.service');
const { notifierSuperviseurs } = require('../services/notification.service');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/:token/messages', verifierConsentement, async (req, res) => {
  const { contenu } = req.body;
  const session = req.session;

  if (!contenu || contenu.trim().length === 0) {
    return res.status(400).json({ erreur: 'Message vide' });
  }

  const { niveau, score } = evaluerRisque(contenu);

  const messageUtilisateur = await prisma.message.create({
    data: { sessionId: session.id, emetteur: 'UTILISATEUR', contenu, scoreRisque: score }
  });

  if (niveau === 'CRITIQUE') {
    await prisma.session.update({ where: { id: session.id }, data: { niveauRisque: 'CRITIQUE' } });
    const alerte = await prisma.alerteUrgence.create({
      data: { sessionId: session.id, messageId: messageUtilisateur.id }
    });
    notifierSuperviseurs(req.app.get('io'), alerte);
  }

  const historique = await prisma.message.findMany({
    where: { sessionId: session.id },
    orderBy: { createdAt: 'asc' }
  });

  const reponseTexte = await genererReponse(historique, niveau);

  const messageBot = await prisma.message.create({
    data: { sessionId: session.id, emetteur: 'BOT', contenu: reponseTexte }
  });

  res.status(200).json({ reponse: reponseTexte, niveauRisque: niveau, messageId: messageBot.id });
});

router.get('/:token/messages', async (req, res) => {
  const { token } = req.params;
  const session = await prisma.session.findUnique({ where: { token } });
  if (!session) return res.status(404).json({ erreur: 'Session introuvable' });

  const messages = await prisma.message.findMany({
    where: { sessionId: session.id },
    orderBy: { createdAt: 'asc' }
  });

  res.json(messages);
});

module.exports = router;