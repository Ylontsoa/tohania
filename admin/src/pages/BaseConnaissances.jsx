import { useEffect, useState } from "react";
import { BookOpen, Plus, CheckCircle2, Trash2 } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import {
  listerContenus, listerCategories, creerContenu, publierContenu, supprimerContenu,
} from "../api";

export default function BaseConnaissances() {
  const [contenus, setContenus] = useState([]);
  const [categories, setCategories] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [nouveau, setNouveau] = useState({ categorieId: "", question: "", reponse: "", langue: "FR" });

  async function charger() {
    setChargement(true);
    try {
      const [c, cat] = await Promise.all([listerContenus(), listerCategories()]);
      setContenus(c);
      setCategories(cat);
    } catch (err) {
      console.error("Erreur chargement base de connaissances :", err);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => { charger(); }, []);

  async function handleCreer(e) {
    e.preventDefault();
    if (!nouveau.categorieId || !nouveau.question || !nouveau.reponse) return;
    try {
      await creerContenu(nouveau);
      setNouveau({ categorieId: "", question: "", reponse: "", langue: "FR" });
      setFormulaireOuvert(false);
      charger();
    } catch (err) { console.error("Erreur création contenu :", err); }
  }

  async function handlePublier(id) {
    try { await publierContenu(id); charger(); }
    catch (err) { console.error("Erreur publication :", err); }
  }

  async function handleSupprimer(id) {
    if (!confirm("Supprimer ce contenu ?")) return;
    try { await supprimerContenu(id); charger(); }
    catch (err) { console.error("Erreur suppression :", err); }
  }

  const badgeStatut = {
    BROUILLON: "bg-line text-ink/60",
    EN_VALIDATION: "bg-gold/20 text-gold",
    PUBLIE: "bg-primary/15 text-primary",
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 bg-mist min-h-screen">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="text-primary" size={22} />
            <h1 className="font-display italic text-2xl text-ink">Base de connaissances</h1>
          </div>
          <button
            onClick={() => setFormulaireOuvert(!formulaireOuvert)}
            className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <Plus size={16} /> {formulaireOuvert ? "Annuler" : "Nouveau contenu"}
          </button>
        </div>

        {formulaireOuvert && (
          <form onSubmit={handleCreer} className="bg-white rounded-2xl p-5 mb-6 shadow-sm space-y-3">
            <select
              value={nouveau.categorieId}
              onChange={(e) => setNouveau({ ...nouveau, categorieId: e.target.value })}
              className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm"
              required
            >
              <option value="">-- Catégorie --</option>
              {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.nom}</option>)}
            </select>

            <input
              placeholder="Question"
              value={nouveau.question}
              onChange={(e) => setNouveau({ ...nouveau, question: e.target.value })}
              className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm"
              required
            />

            <textarea
              placeholder="Réponse"
              value={nouveau.reponse}
              onChange={(e) => setNouveau({ ...nouveau, reponse: e.target.value })}
              className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm"
              rows={4}
              required
            />

            <select
              value={nouveau.langue}
              onChange={(e) => setNouveau({ ...nouveau, langue: e.target.value })}
              className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm"
            >
              <option value="FR">Français</option>
              <option value="MG">Malagasy</option>
            </select>

            <button type="submit" className="bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium">
              Enregistrer en brouillon
            </button>
          </form>
        )}

        {chargement ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {contenus.map((c) => (
              <div key={c.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start gap-2">
                  <p className="text-xs text-ink/40 font-mono">{c.categorie?.nom} · {c.langue}</p>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap font-medium ${badgeStatut[c.statut]}`}>
                    {c.statut}
                  </span>
                </div>
                <p className="font-medium text-sm mt-2 text-ink">{c.question}</p>
                <p className="text-sm text-ink/60 mt-1 line-clamp-3">{c.reponse}</p>
                <div className="flex gap-4 mt-3 pt-3 border-t border-line">
                  {c.statut !== "PUBLIE" && (
                    <button onClick={() => handlePublier(c.id)} className="flex items-center gap-1 text-xs text-primary font-medium">
                      <CheckCircle2 size={13} /> Publier
                    </button>
                  )}
                  <button onClick={() => handleSupprimer(c.id)} className="flex items-center gap-1 text-xs text-coral font-medium">
                    <Trash2 size={13} /> Supprimer
                  </button>
                </div>
              </div>
            ))}
            {contenus.length === 0 && <p className="text-sm text-ink/40 col-span-2">Aucun contenu pour l'instant.</p>}
          </div>
        )}
      </main>
    </div>
  );
}