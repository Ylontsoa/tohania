const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const PROMPT_SYSTEME = `Tu es l'assistant conversationnel de TohanIA, un service d'accompagnement pour les personnes victimes de violences basées sur le genre à Madagascar.

Règles strictes :
- Ne jamais minimiser ce que rapporte la personne, ne jamais la blâmer.
- Ne jamais donner de conseil juridique ou médical définitif : orienter vers un professionnel.
- Rester bref, clair, sans jargon technique.
- Si la personne semble en danger immédiat, prioriser sa sécurité et proposer une mise en relation humaine.
- Ne jamais suggérer de confronter l'agresseur.
- Répondre dans la langue utilisée par la personne (français ou malgache).`;

async function genererReponse(historique, niveauRisque) {
  const model = genAI.getGenerativeModel({ model: 'gemini-flash-lite-latest' });

  const instructionRisque = niveauRisque === 'CRITIQUE'
    ? "\n\nATTENTION : message détecté comme potentiellement critique. Priorise la sécurité immédiate et propose la mise en relation avec un humain."
    : '';

  const chat = model.startChat({
    history: historique.slice(0, -1).map((m) => ({
      role: m.emetteur === 'UTILISATEUR' ? 'user' : 'model',
      parts: [{ text: m.contenu }]
    })),
    systemInstruction: {
      role: 'system',
      parts: [{ text: PROMPT_SYSTEME + instructionRisque }]
    }
  });

  const dernierMessage = historique[historique.length - 1].contenu;
  const resultat = await chat.sendMessage(dernierMessage);
  return resultat.response.text();
}

module.exports = { genererReponse };