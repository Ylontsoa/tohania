import { useEffect, useState } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import { recupererFAQ } from "../api";
import Lantern from "../components/Lantern";
import BottomNav from "../components/BottomNav";
import ExitButton from "../components/ExitButton";

export default function FAQ() {
  const [items, setItems] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [ouvert, setOuvert] = useState(null);

  useEffect(() => {
    recupererFAQ()
      .then(setItems)
      .catch((err) => console.error("Erreur FAQ :", err))
      .finally(() => setChargement(false));
  }, []);

  const categories = [...new Set(items.map((i) => i.categorie?.nom).filter(Boolean))];

  return (
    <div className="h-screen flex flex-col max-w-2xl mx-auto shadow-xl relative">
      <ExitButton token={sessionStorage.getItem("tohania_token")} />

      <header className="bg-gradient-to-r from-primary-dark to-primary text-white px-5 py-4 flex items-center gap-3">
        <BookOpen size={24} />
        <div>
          <h1 className="font-display italic text-lg leading-tight">Informations utiles</h1>
          <p className="text-xs text-white/75">Réponses aux questions fréquentes</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-mist">
        {chargement && (
          <div className="flex flex-col items-center justify-center h-40 gap-2">
            <Lantern size={30} pulse />
          </div>
        )}

        {!chargement && categories.map((cat) => (
          <div key={cat}>
            <p className="text-xs uppercase tracking-wide text-ink/40 font-mono mb-2 px-1">{cat}</p>
            <div className="space-y-2">
              {items.filter((i) => i.categorie?.nom === cat).map((item) => {
                const estOuvert = ouvert === item.id;
                return (
                  <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-line overflow-hidden">
                    <button
                      onClick={() => setOuvert(estOuvert ? null : item.id)}
                      className="w-full flex items-center justify-between p-4 text-left"
                    >
                      <span className="text-sm font-medium text-ink pr-3">{item.question}</span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-ink/40 transition-transform ${estOuvert ? "rotate-180" : ""}`}
                      />
                    </button>
                    {estOuvert && (
                      <p className="px-4 pb-4 text-sm text-ink/70 leading-relaxed">{item.reponse}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {!chargement && items.length === 0 && (
          <p className="text-sm text-ink/40 text-center mt-10">Aucune information publiée pour l'instant.</p>
        )}
      </div>

      <BottomNav />
    </div>
  );
}