import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquareText } from "lucide-react";
import { creerSession, recupererHistorique } from "../api";
import ChatWindow from "../components/ChatWindow";
import ConsentBanner from "../components/ConsentBanner";
import ExitButton from "../components/ExitButton";
import BottomNav from "../components/BottomNav";
import Lantern from "../components/Lantern";

export default function Chat() {
  const [token, setToken] = useState(null);
  const [consentementDonne, setConsentementDonne] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chargement, setChargement] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function initSession() {
      try {
        const existant = sessionStorage.getItem("tohania_token");
        if (existant) {
          setToken(existant);
          const historique = await recupererHistorique(existant);
          setMessages(historique);
          setConsentementDonne(true);
        } else {
          const nouveauToken = await creerSession("WEB");
          sessionStorage.setItem("tohania_token", nouveauToken);
          setToken(nouveauToken);
        }
      } catch (err) {
        console.error("Erreur initialisation session :", err);
      } finally {
        setChargement(false);
      }
    }
    initSession();
  }, []);

  function handleSortie() {
    sessionStorage.removeItem("tohania_token");
  }

  if (chargement) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-3 bg-mist">
        <Lantern size={36} pulse />
        <p className="text-sm text-ink/50">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col relative max-w-2xl mx-auto shadow-xl">
      <ExitButton token={token} onSortie={handleSortie} />

      {!consentementDonne && (
        <ConsentBanner token={token} onAccepte={() => setConsentementDonne(true)} />
      )}

      <header className="bg-gradient-to-r from-primary-dark to-primary text-white px-5 py-4 flex items-center gap-3">
        <Lantern size={34} />
        <div>
          <h1 className="font-display italic text-lg leading-tight">TohanIA</h1>
          <p className="text-xs text-white/75">Un espace anonyme pour être écouté·e</p>
        </div>
      </header>

      {consentementDonne && (
        <ChatWindow token={token} messages={messages} setMessages={setMessages} />
      )}

      <div className="py-2 text-center border-t border-line bg-white">
        <button
          onClick={() => navigate("/feedback")}
          className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-primary-dark font-medium"
        >
          <MessageSquareText size={13} />
          Donner un avis anonyme
        </button>
      </div>

      <BottomNav />
    </div>
  );
}