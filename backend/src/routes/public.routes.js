const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/numeros-urgence', async (req, res) => {
  const numeros = await prisma.numeroUrgence.findMany({ orderBy: { nom: 'asc' } });
  res.json(numeros);
});

router.get('/faq', async (req, res) => {
  const { langue, categorieId } = req.query;

  const faq = await prisma.baseConnaissance.findMany({
    where: {
      statut: 'PUBLIE',
      ...(langue ? { langue } : {}),
      ...(categorieId ? { categorieId: Number(categorieId) } : {}),
    },
    include: { categorie: true },
    orderBy: { createdAt: 'desc' },
  });

  res.json(faq);
});

router.get('/categories', async (req, res) => {
  const categories = await prisma.categorieBesoin.findMany();
  res.json(categories);
});

module.exports = router;