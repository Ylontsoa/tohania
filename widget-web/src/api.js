import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export async function creerSession(canal = "WEB") {
  const { data } = await api.post("/sessions", { canal });
  return data.token;
}

export async function envoyerConsentement(token, type, accepte) {
  const { data } = await api.post(`/sessions/${token}/consentement`, { type, accepte });
  return data;
}

export async function envoyerMessage(token, contenu) {
  const { data } = await api.post(`/sessions/${token}/messages`, { contenu });
  return data;
}

export async function recupererHistorique(token) {
  const { data } = await api.get(`/sessions/${token}/messages`);
  return data;
}

export async function supprimerSession(token) {
  const { data } = await api.delete(`/sessions/${token}`);
  return data;
}

// --- Nouvelles fonctions publiques ---
export async function recupererNumerosUrgence() {
  const { data } = await api.get("/public/numeros-urgence");
  return data;
}

export async function recupererFAQ() {
  const { data } = await api.get("/public/faq");
  return data;
}

export async function recupererCategories() {
  const { data } = await api.get("/public/categories");
  return data;
}

export async function recupererProfessionnels(specialiteId) {
  const { data } = await api.get("/professionnels", {
    params: specialiteId ? { specialiteId } : {},
  });
  return data;
}

export async function demanderMiseEnRelation(professionnelId, sessionToken) {
  const { data } = await api.post(`/professionnels/${professionnelId}/mise-en-relation`, {
    sessionToken,
  });
  return data;
}

export default api;