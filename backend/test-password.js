require('dotenv').config();
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const sup = await prisma.superviseur.findFirst({ where: { contact: 'admin@tohania.org' } });
  if (!sup) {
    console.log('Superviseur introuvable');
    return;
  }
  const ok = await bcrypt.compare('admin1234', sup.motDePasseHash);
  console.log('Résultat comparaison :', ok);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());