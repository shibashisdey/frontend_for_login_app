import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  console.log("Home user:", user);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  if (!user) return null; // Prevent flicker

  return (
    <div className="container mt-4">
      <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Welcome, {user.name || user.email}!</h1>
          <p className="col-md-8 fs-4">This is your personalized dashboard. Explore the features and manage your account with ease.</p>
          <div className="d-grid gap-2 d-md-flex justify-content-md-start">
            <Link to="/profile" className="btn btn-primary btn-lg">Manage Profile</Link>
            {user.role === "admin" && (
              <Link to="/admin/users" className="btn btn-outline-secondary btn-lg">View All Users</Link>
            )}
          </div>
        </div>
      </div>

      <div className="row align-items-md-stretch">
        <div className="col-md-6">
          <div className="h-100 p-5 bg-light border rounded-3">
            <h2>Quick Actions</h2>
            <p>Here are some quick links to help you navigate the application.</p>
            <ul className="list-group">
              <li className="list-group-item"><Link to="/profile">Update Your Profile</Link></li>
              {user.role === "admin" && (
                <>
                  <li className="list-group-item"><Link to="/admin/users">Manage Users</Link></li>
                  <li className="list-group-item"><Link to="/admin/audit-logs">Review Audit Logs</Link></li>
                </>
              )}
              <li className="list-group-item"><button onClick={logout} className="btn btn-link p-0">Logout</button></li>
            </ul>
          </div>
        </div>
        <div className="col-md-6">
          <div className="h-100 p-5 bg-light border rounded-3">
            <h2>About This App</h2>
            <p>This application demonstrates a secure authentication system with user and admin roles, built using React and Bootstrap.</p>
            <p>It features user registration, login, profile management, and administrative tools for user and audit log management.</p>
            <button className="btn btn-outline-secondary" type="button">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}