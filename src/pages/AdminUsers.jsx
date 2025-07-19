// src/pages/AdminUsers.jsx
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getAllUsers } from "../api/auth";

export default function AdminUsers() {
  const { accessToken } = useAuth();
  const [users, setUsers] = useState([]);
  useEffect(() => {
    getAllUsers(accessToken).then(setUsers).catch(() => setUsers([]));
  }, [accessToken]);
  return (
    <div>
      <h2>All Users</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
}