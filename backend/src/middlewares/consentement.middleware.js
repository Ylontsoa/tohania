const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function verifierConsentement(req, res, next) {
  const { token } = req.params;

  const session = await prisma.session.findUnique({ where: { token } });
  if (!session) {
    return res.status(404).json({ erreur: 'Session introuvable' });
  }

  const consentement = await prisma.consentement.findFirst({
    where: { sessionId: session.id, type: 'TRAITEMENT_DONNEES', accepte: true }
  });

  if (!consentement) {
    return res.status(403).json({
      erreur: 'Consentement requis avant de poursuivre la conversation',
      code: 'CONSENTEMENT_MANQUANT'
    });
  }

  req.session = session;
  next();
}

module.exports = { verifierConsentement };