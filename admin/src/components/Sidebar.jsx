import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { BookOpen, Users, AlertTriangle, UserCog, PhoneCall, LogOut, Menu, X } from "lucide-react";
import { deconnecter, recupererNom } from "../auth";
import Lantern from "./Lantern";

const liens = [
  { to: "/base-connaissances", label: "Base de connaissances", icon: BookOpen },
  { to: "/annuaire", label: "Annuaire", icon: Users },
  { to: "/urgence", label: "Numeros d urgence", icon: PhoneCall },
  { to: "/alertes", label: "Alertes", icon: AlertTriangle },
  { to: "/superviseurs", label: "Superviseurs", icon: UserCog },
];

export default function Sidebar() {
  const [ouvert, setOuvert] = useState(false);
  const navigate = useNavigate();

  function handleDeconnexion() {
    deconnecter();
    navigate("/login");
  }

  const contenu = (
    <>
      <div className="flex items-center gap-2.5 mb-8">
        <Lantern size={30} />
        <div>
          <h1 className="font-display italic text-lg leading-tight">TohanIA</h1>
          <p className="text-[11px] text-white/50">Back-office</p>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {liens.map((lien) => (
          <NavLink
            key={lien.to}
            to={lien.to}
            onClick={() => setOuvert(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                isActive ? "bg-primary text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <lien.icon size={17} strokeWidth={1.75} />
            {lien.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/15 pt-3 text-sm">
        <p className="text-white/50 text-xs mb-2 font-mono truncate">{recupererNom()}</p>
        <button
          onClick={handleDeconnexion}
          className="flex items-center gap-1.5 text-coral text-xs hover:text-white transition-colors"
        >
          <LogOut size={13} /> Se deconnecter
        </button>
      </div>
    </>
  );

  return (
    <>
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-ink text-white flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Lantern size={24} />
          <span className="font-display italic">TohanIA</span>
        </div>
        <button onClick={() => setOuvert(!ouvert)} aria-label="Menu">
          {ouvert ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <aside className="hidden md:flex w-64 bg-ink text-white h-screen flex-col p-5 shrink-0">
        {contenu}
      </aside>

      {ouvert && (
        <div className="md:hidden fixed inset-0 z-30 bg-ink/95 flex flex-col p-5 pt-20">
          {contenu}
        </div>
      )}

      <div className="md:hidden h-14 shrink-0" />
    </>
  );
}