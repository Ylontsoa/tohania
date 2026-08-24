import { NavLink } from "react-router-dom";
import { MessageCircle, BookOpen, Users, PhoneCall } from "lucide-react";

const onglets = [
  { to: "/", label: "Discuter", icon: MessageCircle },
  { to: "/faq", label: "Infos", icon: BookOpen },
  { to: "/annuaire", label: "Contacts", icon: Users },
  { to: "/urgence", label: "Urgence", icon: PhoneCall },
];

export default function BottomNav() {
  return (
    <nav className="border-t border-line bg-white flex shrink-0">
      {onglets.map((o) => (
        <NavLink
          key={o.to}
          to={o.to}
          end={o.to === "/"}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
              isActive ? "text-primary" : "text-ink/40 hover:text-ink/70"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <o.icon size={19} strokeWidth={isActive ? 2.2 : 1.75} />
              {o.label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}