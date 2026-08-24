const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { verifierAuthSuperviseur } = require('../middlewares/auth.middleware');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', verifierAuthSuperviseur, async (req, res) => {
  const alertes = await prisma.alerteUrgence.findMany({
    where: { statut: { not: 'RESOLU' } },
    include: { session: true, message: true, traitePar: true },
    orderBy: { dateAlerte: 'desc' }
  });

  res.json(alertes);
});

router.patch('/:id', verifierAuthSuperviseur, async (req, res) => {
  const { statut } = req.body;
  const alerte = await prisma.alerteUrgence.update({
    where: { id: Number(req.params.id) },
    data: { statut, traiteParId: req.superviseur.id }
  });

  res.json(alerte);
});

module.exports = router;