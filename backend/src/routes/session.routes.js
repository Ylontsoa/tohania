const express = require('express');
const crypto = require('crypto');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { canal } = req.body;
  if (!['WHATSAPP', 'WEB', 'SMS'].includes(canal)) {
    return res.status(400).json({ erreur: 'Canal invalide' });
  }

  const token = crypto.randomBytes(24).toString('hex');
  const expireAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 2);

  const session = await prisma.session.create({ data: { token, canal, expireAt } });
  res.status(201).json({ token: session.token });
});

router.post('/:token/consentement', async (req, res) => {
  const { token } = req.params;
  const { type, accepte } = req.body;

  const session = await prisma.session.findUnique({ where: { token } });
  if (!session) return res.status(404).json({ erreur: 'Session introuvable' });

  await prisma.consentement.create({ data: { sessionId: session.id, type, accepte } });
  res.status(201).json({ message: 'Consentement enregistré' });
});

router.delete('/:token', async (req, res) => {
  const { token } = req.params;
  const session = await prisma.session.findUnique({ where: { token } });
  if (!session) return res.status(404).json({ erreur: 'Session introuvable' });

  await prisma.session.delete({ where: { id: session.id } });
  res.status(200).json({ message: 'Session supprimée' });
});

module.exports = router;