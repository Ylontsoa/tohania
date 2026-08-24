import { useEffect, useRef, useState } from "react";
import { Send, MessageCircleHeart } from "lucide-react";
import { envoyerMessage } from "../api";
import Lantern from "./Lantern";

export default function ChatWindow({ token, messages, setMessages }) {
  const [texte, setTexte] = useState("");
  const [enAttente, setEnAttente] = useState(false);
  const finRef = useRef(null);

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, enAttente]);

  async function handleEnvoyer(e) {
    e.preventDefault();
    if (!texte.trim() || enAttente) return;

    const messageLocal = {
      id: `local-${Date.now()}`,
      emetteur: "UTILISATEUR",
      contenu: texte,
    };
    setMessages((prev) => [...prev, messageLocal]);
    setTexte("");
    setEnAttente(true);

    try {
      const reponse = await envoyerMessage(token, messageLocal.contenu);
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, emetteur: "BOT", contenu: reponse.reponse },
      ]);
    } catch (err) {
      console.error("Erreur envoi message :", err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          emetteur: "BOT",
          contenu: "Une erreur est survenue. Réessaie dans un instant.",
        },
      ]);
    } finally {
      setEnAttente(false);
    }
  }

  return (
    <div className="flex flex-col h-full bg-mist">
      <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 space-y-3">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-6 opacity-70">
            <Lantern size={40} />
            <p className="mt-3 text-sm text-ink/60 max-w-[220px]">
              Écris ce que tu veux, quand tu veux. Personne d'autre ne le voit.
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.emetteur === "UTILISATEUR" ? "justify-end" : "justify-start"}`}
          >
            {m.emetteur === "BOT" && (
              <div className="mr-2 mt-1 shrink-0">
                <Lantern size={22} />
              </div>
            )}
            <div
              className={`max-w-[78%] sm:max-w-[65%] px-4 py-2.5 text-sm leading-relaxed ${
                m.emetteur === "UTILISATEUR"
                  ? "bg-primary text-white rounded-2xl rounded-br-md"
                  : "bg-white text-ink rounded-2xl rounded-bl-md shadow-sm border border-line"
              }`}
            >
              {m.contenu}
            </div>
          </div>
        ))}

        {enAttente && (
          <div className="flex justify-start">
            <div className="mr-2 mt-1 shrink-0"><Lantern size={22} pulse /></div>
            <div className="bg-white rounded-2xl rounded-bl-md shadow-sm border border-line px-4 py-3 flex gap-1">
              <span className="w-1.5 h-1.5 bg-ink/30 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-ink/30 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-ink/30 rounded-full animate-bounce" />
            </div>
          </div>
        )}
        <div ref={finRef} />
      </div>

      <form
        onSubmit={handleEnvoyer}
        className="p-3 sm:p-4 border-t border-line bg-white flex gap-2 items-center"
      >
        <input
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Écris ton message ici..."
          className="flex-1 border border-line rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-shadow"
        />
        <button
          type="submit"
          disabled={enAttente || !texte.trim()}
          aria-label="Envoyer"
          className="bg-primary hover:bg-primary-dark transition-colors text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 disabled:opacity-40"
        >
          <Send size={17} strokeWidth={2} />
        </button>
      </form>
    </div>
  );
}