import { Navigate } from "react-router-dom";
import { isAuthenticated, getRole } from "../services/authService";

export default function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  if (role && getRole() !== role) {
    return <Navigate to="/login" />;
  }

  return children;
}