// src/components/Profile/ProfileView.jsx
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import { getProfile } from "../../api/auth";

export default function ProfileView() {
  const { accessToken } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile(accessToken)
      .then(data => {
        setProfile(data);
        setError("");
      })
      .catch(() => setError("Failed to load profile"));
  }, [accessToken]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!profile) return <div className="alert alert-info">Loading profile...</div>;

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Your Profile Information</h5>
      </div>
      <div className="card-body">
        <ul className="list-group list-group-flush">
          <li className="list-group-item"><strong>Name:</strong> {profile.name}</li>
          <li className="list-group-item"><strong>Email:</strong> {profile.email}</li>
          <li className="list-group-item"><strong>Phone:</strong> {profile.phone || 'N/A'}</li>
          <li className="list-group-item"><strong>Gender:</strong> {profile.gender || 'N/A'}</li>
          <li className="list-group-item"><strong>Height:</strong> {profile.height ? `${profile.height} cm` : 'N/A'}</li>
        </ul>
      </div>
    </div>
  );
}
