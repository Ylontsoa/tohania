import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, ShieldCheck } from "lucide-react";
import { connexion } from "../api";
import { sauvegarderToken } from "../auth";
import Lantern from "../components/Lantern";

export default function Login() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [enCours, setEnCours] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setEnCours(true);
    try {
      const data = await connexion(email, motDePasse);
      sauvegarderToken(data.token, data.nom);
      navigate("/base-connaissances");
    } catch (err) {
      setErreur("Identifiants invalides.");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <div className="h-screen flex flex-col md:flex-row">
      {/* Panneau gauche — visible dès mobile en bandeau, plein en desktop */}
      <div className="bg-ink text-white flex flex-col justify-center px-8 py-10 md:py-0 md:w-1/2">
        <Lantern size={44} />
        <h1 className="font-display italic text-3xl mt-6 leading-snug">
          Une lumière reste<br />allumée pour elles.
        </h1>
        <p className="text-white/60 text-sm mt-4 max-w-sm">
          Le back-office TohanIA permet à l'équipe de superviser les alertes,
          l'annuaire des professionnels vérifiés et la base de connaissances.
        </p>
      </div>

      {/* Formulaire */}
      <div className="flex-1 flex items-center justify-center bg-mist p-6">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="text-primary" size={20} />
            <p className="text-xs uppercase tracking-wide text-ink/50 font-mono">Accès superviseur</p>
          </div>
          <h2 className="font-display italic text-2xl text-ink mb-6">Connexion</h2>

          {erreur && (
            <div className="bg-coral/10 text-coral text-sm rounded-xl p-3 mb-4">
              {erreur}
            </div>
          )}

          <label className="text-xs text-ink/50 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm mb-4 mt-1 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
          />

          <label className="text-xs text-ink/50 font-medium">Mot de passe</label>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            required
            className="w-full border border-line rounded-xl px-3.5 py-2.5 text-sm mb-6 mt-1 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
          />

          <button
            type="submit"
            disabled={enCours}
            className="w-full bg-primary hover:bg-primary-dark transition-colors text-white rounded-xl py-3 font-medium disabled:opacity-60 flex items-center justify-center gap-2"
          >
            <LogIn size={16} />
            {enCours ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}