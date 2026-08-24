require('dotenv').config();
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const motDePasseHash = await bcrypt.hash('admin1234', 10);

  const superviseur = await prisma.superviseur.create({
    data: {
      nom: 'Superviseur Principal',
      role: 'Coordinateur',
      contact: 'admin@tohania.org',
      motDePasseHash,
      disponible: true,
    },
  });

  console.log('Superviseur créé :', superviseur.contact);
  console.log('Mot de passe (à changer ensuite) : admin1234');
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());