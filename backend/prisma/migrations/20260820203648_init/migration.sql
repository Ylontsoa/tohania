-- CreateEnum
CREATE TYPE "Canal" AS ENUM ('WHATSAPP', 'WEB', 'SMS');

-- CreateEnum
CREATE TYPE "NiveauRisque" AS ENUM ('STANDARD', 'SENSIBLE', 'CRITIQUE');

-- CreateEnum
CREATE TYPE "Emetteur" AS ENUM ('UTILISATEUR', 'BOT', 'SUPERVISEUR');

-- CreateEnum
CREATE TYPE "StatutRelation" AS ENUM ('INITIE', 'CONFIRME', 'SANS_SUITE');

-- CreateEnum
CREATE TYPE "StatutAlerte" AS ENUM ('EN_ATTENTE', 'PRIS_EN_CHARGE', 'RESOLU');

-- CreateEnum
CREATE TYPE "StatutContenu" AS ENUM ('BROUILLON', 'EN_VALIDATION', 'PUBLIE');

-- CreateEnum
CREATE TYPE "Langue" AS ENUM ('FR', 'MG');

-- CreateEnum
CREATE TYPE "TypeConsentement" AS ENUM ('TRAITEMENT_DONNEES', 'PARTAGE_PROFESSIONNEL');

-- CreateTable
CREATE TABLE "Session" (
    "id" SERIAL NOT NULL,
    "token" TEXT NOT NULL,
    "canal" "Canal" NOT NULL,
    "niveauRisque" "NiveauRisque" NOT NULL DEFAULT 'STANDARD',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastActivityAt" TIMESTAMP(3) NOT NULL,
    "expireAt" TIMESTAMP(3),

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Message" (
    "id" SERIAL NOT NULL,
    "sessionId" INTEGER NOT NULL,
    "emetteur" "Emetteur" NOT NULL,
    "contenu" TEXT NOT NULL,
    "intentionDetectee" TEXT,
    "scoreRisque" DECIMAL(3,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Consentement" (
    "id" SERIAL NOT NULL,
    "sessionId" INTEGER NOT NULL,
    "type" "TypeConsentement" NOT NULL,
    "accepte" BOOLEAN NOT NULL,
    "dateConsentement" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Consentement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CategorieBesoin" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "CategorieBesoin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BaseConnaissance" (
    "id" SERIAL NOT NULL,
    "categorieId" INTEGER NOT NULL,
    "question" TEXT NOT NULL,
    "reponse" TEXT NOT NULL,
    "langue" "Langue" NOT NULL DEFAULT 'FR',
    "validePar" TEXT,
    "statut" "StatutContenu" NOT NULL DEFAULT 'BROUILLON',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BaseConnaissance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpecialiteProfessionnelle" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,

    CONSTRAINT "SpecialiteProfessionnelle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Professionnel" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "specialiteId" INTEGER NOT NULL,
    "telephone" TEXT,
    "email" TEXT,
    "ville" TEXT,
    "adresse" TEXT,
    "disponibilite" TEXT,
    "verifie" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Professionnel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MiseEnRelation" (
    "id" SERIAL NOT NULL,
    "sessionId" INTEGER NOT NULL,
    "professionnelId" INTEGER NOT NULL,
    "dateContact" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" "StatutRelation" NOT NULL DEFAULT 'INITIE',

    CONSTRAINT "MiseEnRelation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NumeroUrgence" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "zone" TEXT,
    "description" TEXT,

    CONSTRAINT "NumeroUrgence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Superviseur" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "role" TEXT,
    "contact" TEXT,
    "motDePasseHash" TEXT NOT NULL,
    "disponible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Superviseur_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlerteUrgence" (
    "id" SERIAL NOT NULL,
    "sessionId" INTEGER NOT NULL,
    "messageId" INTEGER NOT NULL,
    "dateAlerte" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "traiteParId" INTEGER,
    "statut" "StatutAlerte" NOT NULL DEFAULT 'EN_ATTENTE',

    CONSTRAINT "AlerteUrgence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RetourSession" (
    "id" SERIAL NOT NULL,
    "sessionId" INTEGER NOT NULL,
    "utile" BOOLEAN,
    "commentaire" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RetourSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Session_token_key" ON "Session"("token");

-- CreateIndex
CREATE UNIQUE INDEX "AlerteUrgence_messageId_key" ON "AlerteUrgence"("messageId");

-- CreateIndex
CREATE UNIQUE INDEX "RetourSession_sessionId_key" ON "RetourSession"("sessionId");

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consentement" ADD CONSTRAINT "Consentement_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BaseConnaissance" ADD CONSTRAINT "BaseConnaissance_categorieId_fkey" FOREIGN KEY ("categorieId") REFERENCES "CategorieBesoin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Professionnel" ADD CONSTRAINT "Professionnel_specialiteId_fkey" FOREIGN KEY ("specialiteId") REFERENCES "SpecialiteProfessionnelle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiseEnRelation" ADD CONSTRAINT "MiseEnRelation_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiseEnRelation" ADD CONSTRAINT "MiseEnRelation_professionnelId_fkey" FOREIGN KEY ("professionnelId") REFERENCES "Professionnel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlerteUrgence" ADD CONSTRAINT "AlerteUrgence_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlerteUrgence" ADD CONSTRAINT "AlerteUrgence_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "Message"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlerteUrgence" ADD CONSTRAINT "AlerteUrgence_traiteParId_fkey" FOREIGN KEY ("traiteParId") REFERENCES "Superviseur"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RetourSession" ADD CONSTRAINT "RetourSession_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;
