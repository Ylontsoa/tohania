import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThumbsUp, ThumbsDown, ArrowLeft, CheckCircle2 } from "lucide-react";
import api from "../api";
import Lantern from "../components/Lantern";

export default function Feedback() {
  const [utile, setUtile] = useState(null);
  const [commentaire, setCommentaire] = useState("");
  const [envoye, setEnvoye] = useState(false);
  const navigate = useNavigate();

  async function handleEnvoyer() {
    const token = sessionStorage.getItem("tohania_token");
    if (!token) return;
    try {
      await api.post(`/sessions/${token}/feedback`, { utile, commentaire });
      setEnvoye(true);
    } catch (err) {
      console.error("Erreur envoi feedback :", err);
    }
  }

  if (envoye) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-6 bg-mist gap-3">
        <CheckCircle2 className="text-primary" size={40} strokeWidth={1.5} />
        <p className="font-display italic text-xl text-ink">Merci pour ton retour.</p>
        <button
          onClick={() => navigate("/")}
          className="text-sm text-primary underline underline-offset-2 mt-2"
        >
          Retour à la conversation
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center p-6 gap-6 bg-mist max-w-md mx-auto">
      <Lantern size={36} />
      <h2 className="font-display italic text-xl text-ink text-center">
        Cet échange t'a-t-il été utile ?
      </h2>

      <div className="flex gap-4">
        <button
          onClick={() => setUtile(true)}
          className={`flex flex-col items-center gap-1.5 px-6 py-4 rounded-2xl border transition-colors ${
            utile === true ? "bg-primary text-white border-primary" : "border-line text-ink/60 hover:border-primary/40"
          }`}
        >
          <ThumbsUp size={20} strokeWidth={1.75} />
          <span className="text-xs font-medium">Oui</span>
        </button>
        <button
          onClick={() => setUtile(false)}
          className={`flex flex-col items-center gap-1.5 px-6 py-4 rounded-2xl border transition-colors ${
            utile === false ? "bg-coral text-white border-coral" : "border-line text-ink/60 hover:border-coral/40"
          }`}
        >
          <ThumbsDown size={20} strokeWidth={1.75} />
          <span className="text-xs font-medium">Non</span>
        </button>
      </div>

      <textarea
        value={commentaire}
        onChange={(e) => setCommentaire(e.target.value)}
        placeholder="Un commentaire à ajouter (facultatif)"
        className="w-full border border-line rounded-2xl p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
        rows={3}
      />

      <button
        onClick={handleEnvoyer}
        disabled={utile === null}
        className="w-full bg-primary hover:bg-primary-dark transition-colors text-white rounded-2xl py-3.5 font-medium disabled:opacity-40"
      >
        Envoyer
      </button>

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-1.5 text-xs text-ink/50 hover:text-ink"
      >
        <ArrowLeft size={13} /> Retour
      </button>
    </div>
  );
}