import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Home() {
  const { accessToken, roles = [], logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!accessToken) {
      navigate("/login", { replace: true });
    }
  }, [accessToken, navigate]);

  if (!accessToken) return null; // Prevent flicker

  return (
    <div>
      <h1>Welcome to the Login Demo App</h1>
      <button onClick={logout}>Logout</button>
      <Link to="/profile">Profile</Link>
      {roles.includes("ROLE_ADMIN") && (
        <>
          <Link to="/admin/users">All Users</Link>
          <Link to="/admin/audit-logs">Audit Logs</Link>
        </>
      )}
    </div>
  );
}