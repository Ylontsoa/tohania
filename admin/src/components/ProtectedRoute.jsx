import { Navigate } from "react-router-dom";
import { estConnecte } from "../auth";

export default function ProtectedRoute({ children }) {
  if (!estConnecte()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}