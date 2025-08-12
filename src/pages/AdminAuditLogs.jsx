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
    <div className="container mt-4">
      <h2 className="mb-4">Audit Logs</h2>
      <div className="card">
        <div className="card-header bg-primary text-white">
          Recent Activities
        </div>
        <div className="card-body">
          {logs.length === 0 ? (
            <p className="text-muted">No audit logs found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Email</th>
                    <th>Action</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map(log => (
                    <tr key={log.id}>
                      <td>{new Date(log.timestamp).toLocaleString()}</td>
                      <td>{log.email}</td>
                      <td>{log.action}</td>
                      <td>{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}