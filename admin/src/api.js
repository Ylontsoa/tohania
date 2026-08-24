import axios from "axios";
import { recupererToken, deconnecter } from "./auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = recupererToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      deconnecter();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// --- Auth ---
export async function connexion(email, motDePasse) {
  const { data } = await api.post("/admin/connexion", { email, motDePasse });
  return data;
}

// --- Base de connaissances ---
export async function listerContenus() {
  const { data } = await api.get("/admin/base-connaissances");
  return data;
}
export async function listerCategories() {
  const { data } = await api.get("/admin/categories");
  return data;
}
export async function creerContenu(payload) {
  const { data } = await api.post("/admin/base-connaissances", payload);
  return data;
}
export async function publierContenu(id) {
  const { data } = await api.patch(`/admin/base-connaissances/${id}/publier`);
  return data;
}
export async function supprimerContenu(id) {
  await api.delete(`/admin/base-connaissances/${id}`);
}

// --- Professionnels ---
export async function listerProfessionnels() {
  const { data } = await api.get("/admin/professionnels");
  return data;
}
export async function listerSpecialites() {
  const { data } = await api.get("/admin/specialites");
  return data;
}
export async function creerProfessionnel(payload) {
  const { data } = await api.post("/admin/professionnels", payload);
  return data;
}
export async function verifierProfessionnel(id) {
  const { data } = await api.patch(`/admin/professionnels/${id}/verifier`);
  return data;
}
export async function supprimerProfessionnel(id) {
  await api.delete(`/admin/professionnels/${id}`);
}

// --- Numeros d'urgence ---
export async function listerNumerosUrgence() {
  const { data } = await api.get("/admin/numeros-urgence");
  return data;
}
export async function creerNumeroUrgence(payload) {
  const { data } = await api.post("/admin/numeros-urgence", payload);
  return data;
}
export async function modifierNumeroUrgence(id, payload) {
  const { data } = await api.patch(`/admin/numeros-urgence/${id}`, payload);
  return data;
}
export async function supprimerNumeroUrgence(id) {
  await api.delete(`/admin/numeros-urgence/${id}`);
}

// --- Alertes ---
export async function listerAlertes() {
  const { data } = await api.get("/urgence");
  return data;
}
export async function mettreAJourAlerte(id, statut) {
  const { data } = await api.patch(`/urgence/${id}`, { statut });
  return data;
}

// --- Superviseurs ---
export async function listerSuperviseurs() {
  const { data } = await api.get("/admin/superviseurs");
  return data;
}
export async function creerSuperviseur(payload) {
  const { data } = await api.post("/admin/superviseurs", payload);
  return data;
}
export async function changerDisponibilite(id, disponible) {
  const { data } = await api.patch(`/admin/superviseurs/${id}/disponibilite`, { disponible });
  return data;
}

export default api;