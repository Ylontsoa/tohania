export function sauvegarderToken(token, nom) {
  localStorage.setItem("tohania_admin_token", token);
  localStorage.setItem("tohania_admin_nom", nom);
}

export function recupererToken() {
  return localStorage.getItem("tohania_admin_token");
}

export function recupererNom() {
  return localStorage.getItem("tohania_admin_nom");
}

export function deconnecter() {
  localStorage.removeItem("tohania_admin_token");
  localStorage.removeItem("tohania_admin_nom");
}

export function estConnecte() {
  return !!recupererToken();
}