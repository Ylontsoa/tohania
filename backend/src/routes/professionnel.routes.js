const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const { specialiteId, ville } = req.query;

  const professionnels = await prisma.professionnel.findMany({
    where: {
      verifie: true,
      ...(specialiteId ? { specialiteId: Number(specialiteId) } : {}),
      ...(ville ? { ville } : {})
    },
    include: { specialite: true }
  });

  res.json(professionnels);
});

router.post('/:id/mise-en-relation', async (req, res) => {
  const { sessionToken } = req.body;
  const professionnelId = Number(req.params.id);

  const session = await prisma.session.findUnique({ where: { token: sessionToken } });
  if (!session) return res.status(404).json({ erreur: 'Session introuvable' });

  const relation = await prisma.miseEnRelation.create({
    data: { sessionId: session.id, professionnelId }
  });

  res.status(201).json(relation);
});

module.exports = router;