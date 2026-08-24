import { useEffect, useState } from "react";
import { UserCog, Plus, Circle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import { listerSuperviseurs, creerSuperviseur, changerDisponibilite } from "../api";

export default function Superviseurs() {
  const [superviseurs, setSuperviseurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [nouveau, setNouveau] = useState({ nom: "", role: "", contact: "", motDePasse: "" });

  async function charger() {
    setChargement(true);
    try { setSuperviseurs(await listerSuperviseurs()); }
    catch (err) { console.error("Erreur chargement superviseurs :", err); }
    finally { setChargement(false); }
  }

  useEffect(() => { charger(); }, []);

  async function handleCreer(e) {
    e.preventDefault();
    if (!nouveau.nom || !nouveau.contact || !nouveau.motDePasse) return;
    try {
      await creerSuperviseur(nouveau);
      setNouveau({ nom: "", role: "", contact: "", motDePasse: "" });
      setFormulaireOuvert(false);
      charger();
    } catch (err) { console.error("Erreur création superviseur :", err); }
  }

  async function handleToggleDisponibilite(id, disponible) {
    try { await changerDisponibilite(id, !disponible); charger(); }
    catch (err) { console.error("Erreur mise à jour disponibilité :", err); }
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 bg-mist min-h-screen">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <UserCog className="text-primary" size={22} />
            <h1 className="font-display italic text-2xl text-ink">Équipe de supervision</h1>
          </div>
          <button
            onClick={() => setFormulaireOuvert(!formulaireOuvert)}
            className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <Plus size={16} /> {formulaireOuvert ? "Annuler" : "Ajouter"}
          </button>
        </div>

        {formulaireOuvert && (
          <form onSubmit={handleCreer} className="bg-white rounded-2xl p-5 mb-6 shadow-sm space-y-3">
            <input placeholder="Nom complet" value={nouveau.nom} onChange={(e) => setNouveau({ ...nouveau, nom: e.target.value })} className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm" required />
            <input placeholder="Rôle (ex: Coordinatrice)" value={nouveau.role} onChange={(e) => setNouveau({ ...nouveau, role: e.target.value })} className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm" />
            <input placeholder="Email (identifiant de connexion)" value={nouveau.contact} onChange={(e) => setNouveau({ ...nouveau, contact: e.target.value })} className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm" required />
            <input type="password" placeholder="Mot de passe temporaire" value={nouveau.motDePasse} onChange={(e) => setNouveau({ ...nouveau, motDePasse: e.target.value })} className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm" required />
            <button type="submit" className="bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium">
              Créer le compte
            </button>
          </form>
        )}

        {chargement ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {superviseurs.map((s) => (
              <div key={s.id} className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-center">
                <div>
                  <p className="font-medium text-sm text-ink">{s.nom}</p>
                  <p className="text-xs text-ink/50">{s.role} · {s.contact}</p>
                </div>
                <button
                  onClick={() => handleToggleDisponibilite(s.id, s.disponible)}
                  className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${
                    s.disponible ? "bg-primary/15 text-primary" : "bg-line text-ink/50"
                  }`}
                >
                  <Circle size={8} className={s.disponible ? "fill-primary text-primary" : "fill-ink/40 text-ink/40"} />
                  {s.disponible ? "Disponible" : "Indisponible"}
                </button>
              </div>
            ))}
            {superviseurs.length === 0 && <p className="text-sm text-ink/40 col-span-2">Aucun superviseur enregistré.</p>}
          </div>
        )}
      </main>
    </div>
  );
}