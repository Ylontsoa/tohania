const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/:token/feedback', async (req, res) => {
  const { token } = req.params;
  const { utile, commentaire } = req.body;

  const session = await prisma.session.findUnique({ where: { token } });
  if (!session) return res.status(404).json({ erreur: 'Session introuvable' });

  const retour = await prisma.retourSession.upsert({
    where: { sessionId: session.id },
    update: { utile, commentaire },
    create: { sessionId: session.id, utile, commentaire }
  });

  res.status(201).json(retour);
});

module.exports = router;