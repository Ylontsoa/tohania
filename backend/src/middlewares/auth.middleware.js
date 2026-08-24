const jwt = require('jsonwebtoken');

function verifierAuthSuperviseur(req, res, next) {
  const entete = req.headers.authorization;
  if (!entete || !entete.startsWith('Bearer ')) {
    return res.status(401).json({ erreur: 'Authentification requise' });
  }

  const token = entete.split(' ')[1];
  try {
    req.superviseur = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ erreur: 'Token invalide ou expiré' });
  }
}

module.exports = { verifierAuthSuperviseur };