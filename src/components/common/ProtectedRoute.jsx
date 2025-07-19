// src/components/common/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { accessToken, roles } = useAuth();
  if (!accessToken) return <Navigate to="/login" />;
  if (adminOnly && !roles.includes("ROLE_ADMIN")) return <Navigate to="/" />;
  return children;
}