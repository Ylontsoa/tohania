function notifierSuperviseurs(io, alerte) {
  io.to('superviseurs').emit('nouvelle_alerte', alerte);
}

module.exports = { notifierSuperviseurs };