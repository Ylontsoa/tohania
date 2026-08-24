import { useState } from "react";
import { ShieldCheck, Lock, EyeOff } from "lucide-react";
import { envoyerConsentement } from "../api";

export default function ConsentBanner({ token, onAccepte }) {
  const [enCours, setEnCours] = useState(false);

  async function handleAccepter() {
    setEnCours(true);
    try {
      await envoyerConsentement(token, "TRAITEMENT_DONNEES", true);
      onAccepte();
    } catch (err) {
      console.error("Erreur consentement :", err);
    } finally {
      setEnCours(false);
    }
  }

  const points = [
    { icon: EyeOff, texte: "Aucune identité n'est demandée ni enregistrée." },
    { icon: Lock, texte: "Tu peux effacer la conversation à tout moment." },
    { icon: ShieldCheck, texte: "Tes messages servent uniquement à t'orienter." },
  ];

  return (
    <div className="fixed inset-0 bg-ink/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <ShieldCheck className="text-primary" size={28} strokeWidth={1.75} />
          <h2 className="font-display italic text-xl text-ink">
            Avant de commencer
          </h2>
        </div>

        <p className="text-sm text-ink/70 leading-relaxed mb-5">
          Cet espace est anonyme et pensé pour te protéger.
        </p>

        <ul className="space-y-3 mb-6">
          {points.map((p, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-ink/80">
              <p.icon className="text-primary shrink-0 mt-0.5" size={18} strokeWidth={1.75} />
              <span>{p.texte}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={handleAccepter}
          disabled={enCours}
          className="w-full bg-primary hover:bg-primary-dark transition-colors text-white rounded-2xl py-3.5 font-medium disabled:opacity-60"
        >
          {enCours ? "..." : "J'accepte et je continue"}
        </button>
      </div>
    </div>
  );
}