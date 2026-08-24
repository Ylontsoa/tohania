import { useEffect, useState } from "react";
import { PhoneCall, Plus, Pencil, Trash2, MapPin } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import {
  listerNumerosUrgence,
  creerNumeroUrgence,
  modifierNumeroUrgence,
  supprimerNumeroUrgence,
} from "../api";

export default function NumerosUrgence() {
  const [numeros, setNumeros] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [enEdition, setEnEdition] = useState(null);
  const [nouveau, setNouveau] = useState({ nom: "", numero: "", zone: "", description: "" });
  const [erreur, setErreur] = useState("");
  const [enCours, setEnCours] = useState(false);

  async function charger() {
    setChargement(true);
    setErreur("");
    try {
      const data = await listerNumerosUrgence();
      setNumeros(data);
    } catch (err) {
      console.error("Erreur chargement numeros urgence :", err);
      setErreur(
        "Impossible de charger les numeros. " +
        (err.response ? "Code " + err.response.status + " : " + JSON.stringify(err.response.data) : err.message)
      );
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  function ouvrirCreation() {
    setEnEdition(null);
    setNouveau({ nom: "", numero: "", zone: "", description: "" });
    setErreur("");
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(n) {
    setEnEdition(n.id);
    setNouveau({ nom: n.nom, numero: n.numero, zone: n.zone || "", description: n.description || "" });
    setErreur("");
    setFormulaireOuvert(true);
  }

  async function handleValider(e) {
    e.preventDefault();
    setErreur("");

    if (!nouveau.nom || !nouveau.numero) {
      setErreur("Le nom et le numero sont obligatoires.");
      return;
    }

    setEnCours(true);
    try {
      if (enEdition) {
        await modifierNumeroUrgence(enEdition, nouveau);
      } else {
        await creerNumeroUrgence(nouveau);
      }
      setFormulaireOuvert(false);
      setEnEdition(null);
      setNouveau({ nom: "", numero: "", zone: "", description: "" });
      charger();
    } catch (err) {
      console.error("Erreur enregistrement numero :", err);
      const details = err.response
        ? "Code " + err.response.status + " : " + JSON.stringify(err.response.data)
        : err.message;
      setErreur("Echec de l enregistrement. " + details);
    } finally {
      setEnCours(false);
    }
  }

  async function handleSupprimer(id) {
    if (!confirm("Supprimer ce numero d urgence ?")) return;
    try {
      await supprimerNumeroUrgence(id);
      charger();
    } catch (err) {
      console.error("Erreur suppression :", err);
      setErreur("Impossible de supprimer ce numero.");
    }
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 bg-mist min-h-screen">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <PhoneCall className="text-coral" size={22} />
            <h1 className="font-display italic text-2xl text-ink">Numeros d urgence</h1>
          </div>
          <button
            type="button"
            onClick={ouvrirCreation}
            className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <Plus size={16} />
            Ajouter un numero
          </button>
        </div>

        {erreur && (
          <div className="bg-coral/10 text-coral text-sm rounded-xl p-3 mb-4 break-words">
            {erreur}
          </div>
        )}

        {formulaireOuvert && (
          <form onSubmit={handleValider} className="bg-white rounded-2xl p-5 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              placeholder="Nom (ex: Police secours)"
              value={nouveau.nom}
              onChange={(e) => setNouveau({ ...nouveau, nom: e.target.value })}
              className="border border-line rounded-xl px-3.5 py-2.5 text-sm"
              required
            />
            <input
              placeholder="Numero (ex: 117)"
              value={nouveau.numero}
              onChange={(e) => setNouveau({ ...nouveau, numero: e.target.value })}
              className="border border-line rounded-xl px-3.5 py-2.5 text-sm"
              required
            />
            <input
              placeholder="Zone (ex: National)"
              value={nouveau.zone}
              onChange={(e) => setNouveau({ ...nouveau, zone: e.target.value })}
              className="border border-line rounded-xl px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Description courte"
              value={nouveau.description}
              onChange={(e) => setNouveau({ ...nouveau, description: e.target.value })}
              className="border border-line rounded-xl px-3.5 py-2.5 text-sm"
            />
            <div className="sm:col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={enCours}
                className="bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium disabled:opacity-50"
              >
                {enCours ? "Enregistrement..." : enEdition ? "Enregistrer les modifications" : "Ajouter"}
              </button>
              <button
                type="button"
                onClick={() => { setFormulaireOuvert(false); setEnEdition(null); setErreur(""); }}
                className="text-sm text-ink/50 px-4 py-2.5"
              >
                Annuler
              </button>
            </div>
          </form>
        )}

        {chargement ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {numeros.map((n) => (
              <div key={n.id} className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-start gap-3">
                <div>
                  <p className="font-medium text-sm text-ink">{n.nom}</p>
                  <p className="text-lg font-mono text-coral mt-1">{n.numero}</p>
                  {n.zone && (
                    <p className="text-xs text-ink/50 flex items-center gap-1 mt-1">
                      <MapPin size={11} />
                      {n.zone}
                    </p>
                  )}
                  {n.description && <p className="text-xs text-ink/40 mt-1">{n.description}</p>}
                </div>
                <div className="flex gap-3 shrink-0">
                  <button type="button" onClick={() => ouvrirEdition(n)} className="text-primary" title="Modifier">
                    <Pencil size={16} />
                  </button>
                  <button type="button" onClick={() => handleSupprimer(n.id)} className="text-coral" title="Supprimer">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {numeros.length === 0 && (
              <p className="text-sm text-ink/40 col-span-2">Aucun numero enregistre pour l instant.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}