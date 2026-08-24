import { useEffect, useState } from "react";
import { Users, Plus, ShieldCheck, Trash2, Phone, Mail, MapPin } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import {
  listerProfessionnels, listerSpecialites, creerProfessionnel, verifierProfessionnel, supprimerProfessionnel,
} from "../api";

export default function Annuaire() {
  const [professionnels, setProfessionnels] = useState([]);
  const [specialites, setSpecialites] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [nouveau, setNouveau] = useState({
    nom: "", specialiteId: "", telephone: "", email: "", ville: "", adresse: "", disponibilite: "",
  });

  async function charger() {
    setChargement(true);
    try {
      const [p, s] = await Promise.all([listerProfessionnels(), listerSpecialites()]);
      setProfessionnels(p);
      setSpecialites(s);
    } catch (err) { console.error("Erreur chargement annuaire :", err); }
    finally { setChargement(false); }
  }

  useEffect(() => { charger(); }, []);

  async function handleCreer(e) {
    e.preventDefault();
    if (!nouveau.nom || !nouveau.specialiteId) return;
    try {
      await creerProfessionnel(nouveau);
      setNouveau({ nom: "", specialiteId: "", telephone: "", email: "", ville: "", adresse: "", disponibilite: "" });
      setFormulaireOuvert(false);
      charger();
    } catch (err) { console.error("Erreur création professionnel :", err); }
  }

  async function handleVerifier(id) {
    try { await verifierProfessionnel(id); charger(); }
    catch (err) { console.error("Erreur vérification :", err); }
  }

  async function handleSupprimer(id) {
    if (!confirm("Supprimer ce professionnel ?")) return;
    try { await supprimerProfessionnel(id); charger(); }
    catch (err) { console.error("Erreur suppression :", err); }
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 bg-mist min-h-screen">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <Users className="text-primary" size={22} />
            <h1 className="font-display italic text-2xl text-ink">Annuaire des professionnels</h1>
          </div>
          <button
            onClick={() => setFormulaireOuvert(!formulaireOuvert)}
            className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <Plus size={16} /> {formulaireOuvert ? "Annuler" : "Ajouter"}
          </button>
        </div>

        {formulaireOuvert && (
          <form onSubmit={handleCreer} className="bg-white rounded-2xl p-5 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input placeholder="Nom complet" value={nouveau.nom} onChange={(e) => setNouveau({ ...nouveau, nom: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm sm:col-span-2" required />
            <select value={nouveau.specialiteId} onChange={(e) => setNouveau({ ...nouveau, specialiteId: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm" required>
              <option value="">-- Spécialité --</option>
              {specialites.map((s) => <option key={s.id} value={s.id}>{s.nom}</option>)}
            </select>
            <input placeholder="Ville" value={nouveau.ville} onChange={(e) => setNouveau({ ...nouveau, ville: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm" />
            <input placeholder="Téléphone" value={nouveau.telephone} onChange={(e) => setNouveau({ ...nouveau, telephone: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm" />
            <input placeholder="Email" value={nouveau.email} onChange={(e) => setNouveau({ ...nouveau, email: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm" />
            <input placeholder="Adresse" value={nouveau.adresse} onChange={(e) => setNouveau({ ...nouveau, adresse: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm sm:col-span-2" />
            <input placeholder="Disponibilité (ex: Lun-Ven 8h-16h)" value={nouveau.disponibilite} onChange={(e) => setNouveau({ ...nouveau, disponibilite: e.target.value })} className="border border-line rounded-xl px-3.5 py-2.5 text-sm sm:col-span-2" />
            <button type="submit" className="bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl px-4 py-2.5 text-sm font-medium sm:col-span-2">
              Ajouter (non vérifié)
            </button>
          </form>
        )}

        {chargement ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {professionnels.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="font-medium text-sm text-ink">{p.nom}</p>
                    <p className="text-xs text-ink/50">{p.specialite?.nom}</p>
                  </div>
                  <span className={`flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${p.verifie ? "bg-primary/15 text-primary" : "bg-gold/20 text-gold"}`}>
                    <ShieldCheck size={11} /> {p.verifie ? "Vérifié" : "Non vérifié"}
                  </span>
                </div>
                <div className="mt-3 space-y-1 text-xs text-ink/60">
                  {p.ville && <p className="flex items-center gap-1.5"><MapPin size={12} /> {p.ville}</p>}
                  {p.telephone && <p className="flex items-center gap-1.5"><Phone size={12} /> {p.telephone}</p>}
                  {p.email && <p className="flex items-center gap-1.5"><Mail size={12} /> {p.email}</p>}
                </div>
                <div className="flex gap-4 mt-3 pt-3 border-t border-line">
                  {!p.verifie && (
                    <button onClick={() => handleVerifier(p.id)} className="flex items-center gap-1 text-xs text-primary font-medium">
                      <ShieldCheck size={13} /> Vérifier
                    </button>
                  )}
                  <button onClick={() => handleSupprimer(p.id)} className="flex items-center gap-1 text-xs text-coral font-medium">
                    <Trash2 size={13} /> Supprimer
                  </button>
                </div>
              </div>
            ))}
            {professionnels.length === 0 && <p className="text-sm text-ink/40 col-span-2">Aucun professionnel enregistré.</p>}
          </div>
        )}
      </main>
    </div>
  );
}