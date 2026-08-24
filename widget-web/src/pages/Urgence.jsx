import { useEffect, useState } from "react";
import { PhoneCall, MapPin } from "lucide-react";
import { recupererNumerosUrgence } from "../api";
import Lantern from "../components/Lantern";
import BottomNav from "../components/BottomNav";
import ExitButton from "../components/ExitButton";

function CarteNumero({ numero }) {
  const lienAppel = "tel:" + numero.numero;

  return (
    <a
      href={lienAppel}
      className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-line active:scale-95 transition-transform"
    >
      <div>
        <p className="font-medium text-sm text-ink">{numero.nom}</p>
        {numero.zone && (
          <p className="text-xs text-ink/50 flex items-center gap-1 mt-0.5">
            <MapPin size={11} />
            {numero.zone}
          </p>
        )}
        {numero.description && (
          <p className="text-xs text-ink/40 mt-1">{numero.description}</p>
        )}
      </div>
      <div className="flex items-center gap-2 bg-coral text-white rounded-full px-4 py-2 text-sm font-semibold shrink-0">
        <PhoneCall size={14} />
        {numero.numero}
      </div>
    </a>
  );
}

export default function Urgence() {
  const [numeros, setNumeros] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    recupererNumerosUrgence()
      .then((data) => setNumeros(data))
      .catch((err) => console.error("Erreur numeros urgence :", err))
      .finally(() => setChargement(false));
  }, []);

  return (
    <div className="h-screen flex flex-col max-w-2xl mx-auto shadow-xl relative">
      <ExitButton token={sessionStorage.getItem("tohania_token")} />

      <header className="bg-gradient-to-r from-coral to-coral/80 text-white px-5 py-4 flex items-center gap-3">
        <PhoneCall size={26} />
        <div>
          <h1 className="font-display italic text-lg leading-tight">Numeros d urgence</h1>
          <p className="text-xs text-white/80">Appelle directement si tu es en danger</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-mist">
        {chargement && (
          <div className="flex flex-col items-center justify-center h-40 gap-2">
            <Lantern size={30} pulse />
          </div>
        )}

        {!chargement && numeros.map((numero) => (
          <CarteNumero key={numero.id} numero={numero} />
        ))}

        {!chargement && numeros.length === 0 && (
          <p className="text-sm text-ink/40 text-center mt-10">Aucun numero enregistre.</p>
        )}
      </div>

      <BottomNav />
    </div>
  );
}