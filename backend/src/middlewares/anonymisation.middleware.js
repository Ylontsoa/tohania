function anonymiserLogs(req, res, next) {
  if (req.body && req.body.contenu) {
    req.logSafe = { ...req.body, contenu: '[contenu masqué]' };
  }
  next();
}

module.exports = { anonymiserLogs };