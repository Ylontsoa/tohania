import { useEffect, useState } from "react";
import { AlertTriangle, Clock, CheckCircle2 } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import Lantern from "../components/Lantern";
import { listerAlertes, mettreAJourAlerte } from "../api";

export default function Alertes() {
  const [alertes, setAlertes] = useState([]);
  const [chargement, setChargement] = useState(true);

  async function charger() {
    setChargement(true);
    try { setAlertes(await listerAlertes()); }
    catch (err) { console.error("Erreur chargement alertes :", err); }
    finally { setChargement(false); }
  }

  useEffect(() => {
    charger();
    const intervalle = setInterval(charger, 15000);
    return () => clearInterval(intervalle);
  }, []);

  async function handleChangerStatut(id, statut) {
    try { await mettreAJourAlerte(id, statut); charger(); }
    catch (err) { console.error("Erreur mise à jour alerte :", err); }
  }

  const badgeStatut = {
    EN_ATTENTE: "bg-coral/15 text-coral",
    PRIS_EN_CHARGE: "bg-gold/20 text-gold",
    RESOLU: "bg-primary/15 text-primary",
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 bg-mist min-h-screen">
        <div className="flex items-center gap-2.5 mb-6">
          <AlertTriangle className="text-coral" size={22} />
          <h1 className="font-display italic text-2xl text-ink">Alertes critiques</h1>
        </div>

        {chargement ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {alertes.map((a) => (
              <div key={a.id} className="bg-white rounded-2xl p-4 shadow-sm border-l-4 border-coral">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-2">
                    {a.statut === "EN_ATTENTE" ? <Lantern size={18} pulse /> : <Lantern size={18} />}
                    <p className="text-xs text-ink/40 font-mono flex items-center gap-1">
                      <Clock size={11} /> {new Date(a.dateAlerte).toLocaleString("fr-FR")}
                    </p>
                  </div>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${badgeStatut[a.statut]}`}>
                    {a.statut}
                  </span>
                </div>
                <p className="text-sm mt-2 text-ink">"{a.message?.contenu}"</p>
                <p className="text-xs text-ink/40 font-mono mt-1">Session : {a.session?.token?.slice(0, 12)}...</p>
                <div className="flex gap-4 mt-3 pt-3 border-t border-line">
                  {a.statut === "EN_ATTENTE" && (
                    <button onClick={() => handleChangerStatut(a.id, "PRIS_EN_CHARGE")} className="flex items-center gap-1 text-xs text-primary font-medium">
                      <Clock size={13} /> Prendre en charge
                    </button>
                  )}
                  {a.statut !== "RESOLU" && (
                    <button onClick={() => handleChangerStatut(a.id, "RESOLU")} className="flex items-center gap-1 text-xs text-ink/50 font-medium">
                      <CheckCircle2 size={13} /> Marquer résolu
                    </button>
                  )}
                </div>
              </div>
            ))}
            {alertes.length === 0 && <p className="text-sm text-ink/40 col-span-2">Aucune alerte active.</p>}
          </div>
        )}
      </main>
    </div>
  );
}