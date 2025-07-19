// src/pages/AdminAuditLogs.jsx
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getAuditLogs } from "../api/auth";

export default function AdminAuditLogs() {
  const { accessToken } = useAuth();
  const [logs, setLogs] = useState([]);
  useEffect(() => {
    getAuditLogs(accessToken).then(setLogs).catch(() => setLogs([]));
  }, [accessToken]);
  return (
    <div>
      <h2>Audit Logs</h2>
      <ul>
        {logs.map(log => (
          <li key={log.id}>{log.timestamp}: {log.email} - {log.action} ({log.details})</li>
        ))}
      </ul>
    </div>
  );
}