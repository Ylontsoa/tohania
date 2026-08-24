import { useEffect, useState } from "react";
import { Users, Phone, MapPin, ShieldCheck, Check } from "lucide-react";
import { recupererProfessionnels, demanderMiseEnRelation } from "../api";
import Lantern from "../components/Lantern";
import BottomNav from "../components/BottomNav";
import ExitButton from "../components/ExitButton";

export default function Annuaire() {
  const [professionnels, setProfessionnels] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [contacte, setContacte] = useState(null);

  useEffect(() => {
    recupererProfessionnels()
      .then(setProfessionnels)
      .catch((err) => console.error("Erreur annuaire :", err))
      .finally(() => setChargement(false));
  }, []);

  async function handleContacter(id) {
    const token = sessionStorage.getItem("tohania_token");
    if (!token) return;
    try {
      await demanderMiseEnRelation(id, token);
      setContacte(id);
    } catch (err) {
      console.error("Erreur mise en relation :", err);
    }
  }

  return (
    <div className="h-screen flex flex-col max-w-2xl mx-auto shadow-xl relative">
      <ExitButton token={sessionStorage.getItem("tohania_token")} />

      <header className="bg-gradient-to-r from-primary-dark to-primary text-white px-5 py-4 flex items-center gap-3">
        <Users size={24} />
        <div>
          <h1 className="font-display italic text-lg leading-tight">Professionnels vérifiés</h1>
          <p className="text-xs text-white/75">Médecins, psychologues, avocats, structures</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-mist">
        {chargement && (
          <div className="flex flex-col items-center justify-center h-40 gap-2">
            <Lantern size={30} pulse />
          </div>
        )}

        {!chargement && professionnels.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm border border-line">
            <div className="flex items-center gap-1.5 text-primary text-[11px] font-medium mb-1">
              <ShieldCheck size={12} /> Vérifié
            </div>
            <p className="font-medium text-sm text-ink">{p.nom}</p>
            <p className="text-xs text-ink/50">{p.specialite?.nom}</p>

            <div className="mt-2 space-y-1 text-xs text-ink/60">
              {p.ville && <p className="flex items-center gap-1.5"><MapPin size={12} /> {p.ville}</p>}
              {p.telephone && <p className="flex items-center gap-1.5"><Phone size={12} /> {p.telephone}</p>}
              {p.disponibilite && <p className="text-ink/40 italic">{p.disponibilite}</p>}
            </div>

            <button
              onClick={() => handleContacter(p.id)}
              disabled={contacte === p.id}
              className={`mt-3 w-full flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-medium transition-colors ${
                contacte === p.id
                  ? "bg-primary/15 text-primary"
                  : "bg-primary text-white hover:bg-primary-dark"
              }`}
            >
              {contacte === p.id ? (
                <><Check size={15} /> Demande envoyée</>
              ) : (
                "Demander une mise en relation"
              )}
            </button>
          </div>
        ))}

        {!chargement && professionnels.length === 0 && (
          <p className="text-sm text-ink/40 text-center mt-10">Aucun professionnel disponible pour l'instant.</p>
        )}
      </div>

      <BottomNav />
    </div>
  );
}