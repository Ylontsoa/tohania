import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import BaseConnaissances from "./pages/BaseConnaissances";
import Annuaire from "./pages/Annuaire";
import Alertes from "./pages/Alertes";
import Superviseurs from "./pages/Superviseurs";
import NumerosUrgence from "./pages/NumerosUrgence";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/base-connaissances" replace />} />
        <Route
          path="/base-connaissances"
          element={<ProtectedRoute><BaseConnaissances /></ProtectedRoute>}
        />
        <Route
          path="/annuaire"
          element={<ProtectedRoute><Annuaire /></ProtectedRoute>}
        />
        <Route
          path="/urgence"
          element={<ProtectedRoute><NumerosUrgence /></ProtectedRoute>}
        />
        <Route
          path="/alertes"
          element={<ProtectedRoute><Alertes /></ProtectedRoute>}
        />
        <Route
          path="/superviseurs"
          element={<ProtectedRoute><Superviseurs /></ProtectedRoute>}
        />
      </Routes>
    </BrowserRouter>
  );
}