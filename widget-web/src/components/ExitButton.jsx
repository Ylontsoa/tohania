import { useState } from "react";
import { LogOut } from "lucide-react";
import { supprimerSession } from "../api";

export default function ExitButton({ token, onSortie }) {
  const [confirmation, setConfirmation] = useState(false);

  async function handleSortie() {
    if (!confirmation) {
      setConfirmation(true);
      setTimeout(() => setConfirmation(false), 3000);
      return;
    }
    try {
      if (token) await supprimerSession(token);
    } catch (err) {
      console.error("Erreur suppression session :", err);
    } finally {
      if (onSortie) onSortie();
      window.location.href = "https://www.google.com";
    }
  }

  return (
    <button
      onClick={handleSortie}
      className={`fixed top-3 right-3 z-40 flex items-center gap-1.5 rounded-full shadow-md text-xs font-medium px-3 py-2 transition-all ${
        confirmation
          ? "bg-coral text-white"
          : "bg-white/90 backdrop-blur text-ink/60 hover:text-coral"
      }`}
      title="Quitter rapidement et effacer la session"
    >
      <LogOut size={14} strokeWidth={2} />
      {confirmation ? "Confirmer la sortie" : "Sortie rapide"}
    </button>
  );
}