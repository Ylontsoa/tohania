import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from "./pages/Chat";
import Feedback from "./pages/Feedback";
import FAQ from "./pages/FAQ";
import Annuaire from "./pages/Annuaire";
import Urgence from "./pages/Urgence";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Chat />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/annuaire" element={<Annuaire />} />
        <Route path="/urgence" element={<Urgence />} />
      </Routes>
    </BrowserRouter>
  );
}