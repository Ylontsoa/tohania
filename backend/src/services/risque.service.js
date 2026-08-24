const MOTS_CLES_CRITIQUES = [
  'il va me tuer', 'elle va me tuer', 'je ne suis pas en sécurité',
  'il me menace', 'il a une arme', 'je suis enfermée', 'je suis enfermé',
  'aide-moi maintenant', 'au secours', 'il est violent en ce moment'
];

const MOTS_CLES_SENSIBLES = [
  'violence', 'peur', 'menace', 'frappe', 'frappé', 'agression', 'harcèlement'
];

function evaluerRisque(texte) {
  const contenu = texte.toLowerCase();

  if (MOTS_CLES_CRITIQUES.some((mot) => contenu.includes(mot))) {
    return { niveau: 'CRITIQUE', score: 0.95 };
  }
  if (MOTS_CLES_SENSIBLES.some((mot) => contenu.includes(mot))) {
    return { niveau: 'SENSIBLE', score: 0.6 };
  }
  return { niveau: 'STANDARD', score: 0.1 };
}

module.exports = { evaluerRisque };