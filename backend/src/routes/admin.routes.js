const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { verifierAuthSuperviseur } = require('../middlewares/auth.middleware');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/connexion', async (req, res) => {
  const { email, motDePasse } = req.body;

  const superviseur = await prisma.superviseur.findFirst({ where: { contact: email } });
  if (!superviseur) return res.status(401).json({ erreur: 'Identifiants invalides' });

  const valide = await bcrypt.compare(motDePasse, superviseur.motDePasseHash);
  if (!valide) return res.status(401).json({ erreur: 'Identifiants invalides' });

  const token = jwt.sign({ id: superviseur.id, nom: superviseur.nom }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, nom: superviseur.nom });
});

// --- Base de connaissances ---
router.get('/base-connaissances', verifierAuthSuperviseur, async (req, res) => {
  const contenus = await prisma.baseConnaissance.findMany({
    include: { categorie: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json(contenus);
});

router.get('/categories', verifierAuthSuperviseur, async (req, res) => {
  const categories = await prisma.categorieBesoin.findMany();
  res.json(categories);
});

router.post('/base-connaissances', verifierAuthSuperviseur, async (req, res) => {
  const { categorieId, question, reponse, langue } = req.body;

  const contenu = await prisma.baseConnaissance.create({
    data: {
      categorieId: Number(categorieId),
      question,
      reponse,
      langue,
      validePar: req.superviseur.nom,
      statut: 'EN_VALIDATION'
    }
  });

  res.status(201).json(contenu);
});

router.patch('/base-connaissances/:id/publier', verifierAuthSuperviseur, async (req, res) => {
  const contenu = await prisma.baseConnaissance.update({
    where: { id: Number(req.params.id) },
    data: { statut: 'PUBLIE' }
  });
  res.json(contenu);
});

router.delete('/base-connaissances/:id', verifierAuthSuperviseur, async (req, res) => {
  await prisma.baseConnaissance.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
});

// --- Annuaire professionnels ---
router.get('/professionnels', verifierAuthSuperviseur, async (req, res) => {
  const professionnels = await prisma.professionnel.findMany({
    include: { specialite: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json(professionnels);
});

router.get('/specialites', verifierAuthSuperviseur, async (req, res) => {
  const specialites = await prisma.specialiteProfessionnelle.findMany();
  res.json(specialites);
});

router.post('/professionnels', verifierAuthSuperviseur, async (req, res) => {
  const { nom, specialiteId, telephone, email, ville, adresse, disponibilite } = req.body;

  const professionnel = await prisma.professionnel.create({
    data: {
      nom,
      specialiteId: Number(specialiteId),
      telephone,
      email,
      ville,
      adresse,
      disponibilite,
      verifie: false
    }
  });

  res.status(201).json(professionnel);
});

router.patch('/professionnels/:id/verifier', verifierAuthSuperviseur, async (req, res) => {
  const professionnel = await prisma.professionnel.update({
    where: { id: Number(req.params.id) },
    data: { verifie: true }
  });
  res.json(professionnel);
});

router.delete('/professionnels/:id', verifierAuthSuperviseur, async (req, res) => {
  await prisma.professionnel.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
});

// --- Numeros d'urgence ---
router.get('/numeros-urgence', verifierAuthSuperviseur, async (req, res) => {
  const numeros = await prisma.numeroUrgence.findMany({ orderBy: { nom: 'asc' } });
  res.json(numeros);
});

router.post('/numeros-urgence', verifierAuthSuperviseur, async (req, res) => {
  const { nom, numero, zone, description } = req.body;

  const nouveau = await prisma.numeroUrgence.create({
    data: { nom, numero, zone, description }
  });

  res.status(201).json(nouveau);
});

router.patch('/numeros-urgence/:id', verifierAuthSuperviseur, async (req, res) => {
  const { nom, numero, zone, description } = req.body;

  const modifie = await prisma.numeroUrgence.update({
    where: { id: Number(req.params.id) },
    data: { nom, numero, zone, description }
  });

  res.json(modifie);
});

router.delete('/numeros-urgence/:id', verifierAuthSuperviseur, async (req, res) => {
  await prisma.numeroUrgence.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
});

// --- Superviseurs ---
router.get('/superviseurs', verifierAuthSuperviseur, async (req, res) => {
  const superviseurs = await prisma.superviseur.findMany({
    select: { id: true, nom: true, role: true, contact: true, disponible: true }
  });
  res.json(superviseurs);
});

router.post('/superviseurs', verifierAuthSuperviseur, async (req, res) => {
  const { nom, role, contact, motDePasse } = req.body;
  const motDePasseHash = await bcrypt.hash(motDePasse, 10);

  const superviseur = await prisma.superviseur.create({
    data: { nom, role, contact, motDePasseHash }
  });

  res.status(201).json({ id: superviseur.id, nom: superviseur.nom });
});

router.patch('/superviseurs/:id/disponibilite', verifierAuthSuperviseur, async (req, res) => {
  const { disponible } = req.body;
  const superviseur = await prisma.superviseur.update({
    where: { id: Number(req.params.id) },
    data: { disponible }
  });
  res.json(superviseur);
});

module.exports = router;