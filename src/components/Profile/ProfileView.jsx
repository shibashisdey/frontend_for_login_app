// src/components/Profile/ProfileView.jsx
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import { getProfile } from "../../api/auth";

export default function ProfileView() {
  const { accessToken } = useAuth();
  const [msg, setMsg] = useState("");
  useEffect(() => {
    getProfile(accessToken).then(setMsg).catch(() => setMsg("Failed to load profile"));
  }, [accessToken]);
  return (
    <div>
      <h2>Profile</h2>
      <p>{msg}</p>
    </div>
  );
}